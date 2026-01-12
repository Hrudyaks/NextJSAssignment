"use server";

import { revalidatePath } from "next/cache";
import { MovieAdd, ReviewAdd } from "../movies/types/types";

export async function addReview(
  prevState: { error?: string | null },
  data: ReviewAdd
) {
  try {
    await fetch("http://localhost:3001/reviews", {
      method: "POST",
      body: JSON.stringify(data),
      headers: { "Content-Type": "application/json" },
    });
    return { error: null };
  } catch {
    return { error: "Failed to add review" };
  }
}

export async function addMovie(data: MovieAdd) {

  await fetch(`${process.env.NEXT_PUBLIC_API_URL}/movies`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  revalidatePath("/movies");

  return { success: true };
}