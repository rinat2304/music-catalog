"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type Song = {
  id: number;
  title: string;
};

type AddTrackFormProps = {
  albumId: number;
  songs: Song[];
};

export default function AddTrackForm({
  albumId,
  songs,
}: AddTrackFormProps) {
  const router = useRouter();

  const [songId, setSongId] = useState("");
  const [trackNumber, setTrackNumber] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const response = await fetch(`/api/albums/${albumId}/tracks`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        songId,
        trackNumber,
      }),
    });

    if (!response.ok) {
      const data = await response.json();
      setError(data.error ?? "Не удалось добавить песню");
      return;
    }

    setSongId("");
    setTrackNumber("");

    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="form form-column">
      <select
        value={songId}
        onChange={(event) => setSongId(event.target.value)}
      >
        <option value="">Выберите песню</option>

        {songs.map((song) => (
          <option key={song.id} value={song.id}>
            {song.title}
          </option>
        ))}
      </select>

      <input
        type="number"
        min="1"
        placeholder="Порядковый номер"
        value={trackNumber}
        onChange={(event) => setTrackNumber(event.target.value)}
      />

      <button type="submit">Добавить песню</button>

      {error && <p className="error">{error}</p>}
    </form>
  );
}