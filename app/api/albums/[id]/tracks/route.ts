import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function POST(
  request: Request,
  { params }: RouteContext
) {
  const { id } = await params;
  const albumId = Number(id);

  if (!Number.isInteger(albumId)) {
    return NextResponse.json(
      { error: "Invalid album id" },
      { status: 400 }
    );
  }

  const body = await request.json();

  const songId = Number(body.songId);
  const trackNumber = Number(body.trackNumber);

  if (!Number.isInteger(songId)) {
    return NextResponse.json(
      { error: "Song is required" },
      { status: 400 }
    );
  }

  if (!Number.isInteger(trackNumber) || trackNumber < 1) {
    return NextResponse.json(
      { error: "Track number must be a positive integer" },
      { status: 400 }
    );
  }

  const album = await prisma.album.findUnique({
    where: {
      id: albumId,
    },
  });

  if (!album) {
    return NextResponse.json(
      { error: "Album not found" },
      { status: 404 }
    );
  }

  const song = await prisma.song.findUnique({
    where: {
      id: songId,
    },
  });

  if (!song) {
    return NextResponse.json(
      { error: "Song not found" },
      { status: 404 }
    );
  }

  const existingTrack = await prisma.albumTrack.findFirst({
    where: {
      OR: [
        {
          albumId,
          songId,
        },
        {
          albumId,
          trackNumber,
        },
      ],
    },
  });

  if (existingTrack) {
    return NextResponse.json(
      {
        error:
          existingTrack.songId === songId
            ? "Song is already in this album"
            : "Track number is already used in this album",
      },
      { status: 409 }
    );
  }

  const track = await prisma.albumTrack.create({
    data: {
      albumId,
      songId,
      trackNumber,
    },
  });

  return NextResponse.json(track, { status: 201 });
}