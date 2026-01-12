"use client";

import { usePathname } from "next/navigation";

export default function NotFound() {
  const pathname = usePathname();

  const text =
    pathname?.split("/").includes("theatres")
      ? "Theatre Not Available 🍿"
      : "Movie Not Found 🎬";

  return (
    <div className="flex h-screen flex-col items-center justify-center">
      <h1 className="text-3xl font-bold">{text}</h1>
    </div>
  );
}
