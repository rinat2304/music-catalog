"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function AddSongForm() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const response = await fetch("/api/songs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
      }),
    });

    if (!response.ok) {
      const data = await response.json();

      setError(data.error ?? "Не удалось создать песню");
      return;
    }

    setTitle("");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        type="text"
        placeholder="Название песни"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />

      <button type="submit">Добавить</button>

      {error && <p className="error">{error}</p>}
    </form>
  );
}