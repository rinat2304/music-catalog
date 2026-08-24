import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const songs = await prisma.song.findMany({
    orderBy: {
      title: "asc",
    },
  });

  return NextResponse.json(songs);
}

export async function POST(request: Request) {
  const body = await request.json();
  const title = body.title?.trim();

  if (!title) {
    return NextResponse.json(
      { error: "Song title is required" },
      { status: 400 }
    );
  }

  const song = await prisma.song.create({
    data: {
      title,
    },
  });

  return NextResponse.json(song, { status: 201 });
}