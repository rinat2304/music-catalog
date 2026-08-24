import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../app/generated/prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not defined");
}

const adapter = new PrismaBetterSqlite3({
  url: connectionString,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const beatles = await prisma.artist.create({
    data: {
      name: "The Beatles",
    },
  });

  const pinkFloyd = await prisma.artist.create({
    data: {
      name: "Pink Floyd",
    },
  });

  const abbeyRoad = await prisma.album.create({
    data: {
      title: "Abbey Road",
      releaseYear: 1969,
      artistId: beatles.id,
    },
  });

  const letItBe = await prisma.album.create({
    data: {
      title: "Let It Be",
      releaseYear: 1970,
      artistId: beatles.id,
    },
  });

  const darkSideOfTheMoon = await prisma.album.create({
    data: {
      title: "The Dark Side of the Moon",
      releaseYear: 1973,
      artistId: pinkFloyd.id,
    },
  });

  const something = await prisma.song.create({
    data: {
      title: "Something",
    },
  });

  const comeTogether = await prisma.song.create({
    data: {
      title: "Come Together",
    },
  });

  const twoOfUs = await prisma.song.create({
    data: {
      title: "Two of Us",
    },
  });

  const money = await prisma.song.create({
    data: {
      title: "Money",
    },
  });

  await prisma.albumTrack.createMany({
    data: [
      {
        albumId: abbeyRoad.id,
        songId: comeTogether.id,
        trackNumber: 1,
      },
      {
        albumId: abbeyRoad.id,
        songId: something.id,
        trackNumber: 2,
      },
      {
        albumId: letItBe.id,
        songId: twoOfUs.id,
        trackNumber: 1,
      },
      {
        albumId: letItBe.id,
        songId: something.id,
        trackNumber: 4,
      },
      {
        albumId: darkSideOfTheMoon.id,
        songId: money.id,
        trackNumber: 6,
      },
    ],
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });