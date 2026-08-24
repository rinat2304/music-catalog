import { prisma } from "@/lib/prisma";
import AddSongForm from "./add-song-form";

export default async function SongsPage() {
  const songs = await prisma.song.findMany({
    orderBy: {
      title: "asc",
    },
  });

  return (
    <main className="container">
      <h1>Песни</h1>

      <AddSongForm />

      <div className="list">
        {songs.map((song) => (
          <div key={song.id} className="list-item">
            {song.title}
          </div>
        ))}
      </div>
    </main>
  );
}