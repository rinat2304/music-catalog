import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const albums = await prisma.album.findMany({
    orderBy: {
      title: "asc",
    },
    include: {
      artist: true,
    },
  });

  return NextResponse.json(albums);
}

export async function POST(request: Request) {
  const body = await request.json();

  const title = body.title?.trim();
  const releaseYear = Number(body.releaseYear);
  const artistId = Number(body.artistId);

  if (!title) {
    return NextResponse.json(
      { error: "Album title is required" },
      { status: 400 }
    );
  }

  if (!Number.isInteger(releaseYear)) {
    return NextResponse.json(
      { error: "Release year must be an integer" },
      { status: 400 }
    );
  }

  if (!Number.isInteger(artistId)) {
    return NextResponse.json(
      { error: "Artist is required" },
      { status: 400 }
    );
  }

  const artist = await prisma.artist.findUnique({
    where: {
      id: artistId,
    },
  });

  if (!artist) {
    return NextResponse.json(
      { error: "Artist not found" },
      { status: 404 }
    );
  }

  const album = await prisma.album.create({
    data: {
      title,
      releaseYear,
      artistId,
    },
  });

  return NextResponse.json(album, { status: 201 });
}