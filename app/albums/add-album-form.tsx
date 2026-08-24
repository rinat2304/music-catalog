"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type Artist = {
  id: number;
  name: string;
};

type AddAlbumFormProps = {
  artists: Artist[];
};

export default function AddAlbumForm({
  artists,
}: AddAlbumFormProps) {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [releaseYear, setReleaseYear] = useState("");
  const [artistId, setArtistId] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const response = await fetch("/api/albums", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        releaseYear,
        artistId,
      }),
    });

    if (!response.ok) {
      const data = await response.json();
      setError(data.error ?? "Не удалось создать альбом");
      return;
    }

    setTitle("");
    setReleaseYear("");
    setArtistId("");

    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="form form-column">
      <input
        type="text"
        placeholder="Название альбома"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />

      <select
        value={artistId}
        onChange={(event) => setArtistId(event.target.value)}
      >
        <option value="">Выберите исполнителя</option>

        {artists.map((artist) => (
          <option key={artist.id} value={artist.id}>
            {artist.name}
          </option>
        ))}
      </select>

      <input
        type="number"
        placeholder="Год выпуска"
        value={releaseYear}
        onChange={(event) => setReleaseYear(event.target.value)}
      />

      <button type="submit">Добавить альбом</button>

      {error && <p className="error">{error}</p>}
    </form>
  );
}