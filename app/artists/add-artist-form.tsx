"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function AddArtistForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const response = await fetch("/api/artists", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name }),
    });

    if (!response.ok) {
      const data = await response.json();
      setError(data.error ?? "Не удалось создать исполнителя");
      return;
    }

    setName("");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        type="text"
        placeholder="Имя исполнителя"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      <button type="submit">Добавить</button>

      {error && <p className="error">{error}</p>}
    </form>
  );
}