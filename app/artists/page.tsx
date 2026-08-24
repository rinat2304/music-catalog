import { prisma } from "@/lib/prisma";
import Link from "next/link";
import AddArtistForm from "./add-artist-form";

export default async function ArtistsPage() {
  const artists = await prisma.artist.findMany({
    orderBy: {
      name: "asc",
    },
  });

  return (
    <main className="container">
      <h1>Исполнители</h1>

      <AddArtistForm />

      <div className="list">
        {artists.map((artist) => (
          <Link
            key={artist.id}
            href={`/artists/${artist.id}`}
            className="list-item"
          >
            {artist.name}
          </Link>
        ))}
      </div>
    </main>
  );
}