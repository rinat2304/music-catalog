import { prisma } from "@/lib/prisma";
import Link from "next/link";
import AddAlbumForm from "./add-album-form";

export default async function AlbumsPage() {
  const [albums, artists] = await Promise.all([
    prisma.album.findMany({
      orderBy: {
        title: "asc",
      },
      include: {
        artist: true,
      },
    }),
    prisma.artist.findMany({
      orderBy: {
        name: "asc",
      },
    }),
  ]);

  return (
    <main className="container">
      <Link href="/artists">← Исполнители</Link>

      <h1>Альбомы</h1>

      <AddAlbumForm artists={artists} />

      <div className="list">
        {albums.map((album) => (
          <Link
            key={album.id}
            href={`/albums/${album.id}`}
            className="list-item"
          >
            <div>
              <strong>{album.title}</strong>
              <div>{album.artist.name}</div>
            </div>

            <span>{album.releaseYear}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}