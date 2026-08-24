import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";

type ArtistPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ArtistPage({ params }: ArtistPageProps) {
  const { id } = await params;
  const artistId = Number(id);

  if (!Number.isInteger(artistId)) {
    notFound();
  }

  const artist = await prisma.artist.findUnique({
    where: {
      id: artistId,
    },
    include: {
      albums: {
        orderBy: {
          releaseYear: "asc",
        },
      },
    },
  });

  if (!artist) {
    notFound();
  }

  return (
    <main className="container">
      <Link href="/artists">← Исполнители</Link>

      <h1>{artist.name}</h1>

      <h2>Альбомы</h2>

      {artist.albums.length === 0 ? (
        <p>У исполнителя пока нет альбомов.</p>
      ) : (
        <div className="list">
          {artist.albums.map((album) => (
            <Link
              key={album.id}
              href={`/albums/${album.id}`}
              className="list-item"
            >
              <strong>{album.title}</strong>
              <span>{album.releaseYear}</span>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}