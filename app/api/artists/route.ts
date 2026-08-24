import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const artists = await prisma.artist.findMany({
    orderBy: {
      name: "asc",
    },
  });

  return NextResponse.json(artists);
}

export async function POST(request: Request) {
  const body = await request.json();
  const name = body.name?.trim();

  if (!name) {
    return NextResponse.json(
      { error: "Artist name is required" },
      { status: 400 }
    );
  }

  const artist = await prisma.artist.create({
    data: {
      name,
    },
  });

  return NextResponse.json(artist, { status: 201 });
}