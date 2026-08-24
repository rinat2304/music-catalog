import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddTrackForm from "./add-track-form";

type AlbumPageProps = {
    params: Promise<{
        id: string;
    }>;
};

export default async function AlbumPage({ params }: AlbumPageProps) {
    const { id } = await params;
    const albumId = Number(id);

    if (!Number.isInteger(albumId)) {
        notFound();
    }

    const [album, songs] = await Promise.all([
        prisma.album.findUnique({
            where: {
                id: albumId,
            },
            include: {
                artist: true,
                tracks: {
                    orderBy: {
                        trackNumber: "asc",
                    },
                    include: {
                        song: true,
                    },
                },
            },
        }),

        prisma.song.findMany({
            orderBy: {
                title: "asc",
            },
        }),
    ]);

    if (!album) {
        notFound();
    }

    return (
        <main className="container">
            <Link href="/albums">← Альбомы</Link>

            <h1>{album.title}</h1>

            <p>
                {album.artist.name} · {album.releaseYear}
            </p>

            <h2>Песни</h2>

            <AddTrackForm
                albumId={album.id}
                songs={songs}
            />

            {album.tracks.length === 0 ? (
                <p>В альбоме пока нет песен.</p>
            ) : (
                <div className="list">
                    {album.tracks.map((track) => (
                        <div
                            key={`${track.albumId}-${track.songId}`}
                            className="list-item track-item"
                        >
                            <span>{track.trackNumber}</span>
                            <span>{track.song.title}</span>
                        </div>
                    ))}
                </div>
            )}
        </main>
    );
}