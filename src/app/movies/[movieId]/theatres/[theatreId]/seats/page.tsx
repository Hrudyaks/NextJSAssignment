"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Movie, Seat } from "@/app/movies/types/types";
import Link from "next/link";

const SeatDetails = () => {
  const params = useParams<{ movieId: string; theatreId: string }>();
  const { movieId, theatreId } = params;

  const [seats, setSeats] = useState<Seat[]>([]);
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const seatRes = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/seats?theatreId=${theatreId}`
        );

        if (!seatRes.ok) {
          throw new Error("Failed to fetch seat details");
        }

        const seatsData: Seat[] = await seatRes.json();

        const movieRes = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/movies/${movieId}`
        );

        if (!movieRes.ok) {
          throw new Error("Failed to fetch movie details");
        }

        const movieData: Movie = await movieRes.json();

        setSeats(seatsData);
        setMovie(movieData);
      } catch (err) {
        setError("Something went wrong while loading seat details "+err);
      } finally {
        setLoading(false);
      }
    };

    if (movieId && theatreId) {
      fetchData();
    }
  }, [movieId, theatreId]);

  if (loading) {
    return(
        <div className="flex justify-center items-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600"></div>
        </div>
    );
  }

  if (error) {
    return <p className="p-8 text-red-600">{error}</p>;
  }

  if (!movie) {
    return <p className="p-8">Movie not found</p>;
  }

  return (
    <div className="p-8">
        <Link href={`/movies/${movieId}/theatres`} className="text-blue-600 underline mb-4 inline-block">
            &larr; Back
        </Link>
      <h2 className="text-3xl font-bold mb-6">
        Seat Availability for {movie.title}
      </h2>

      {seats.map((seat) => (
        <div key={seat.id} className="border rounded-lg p-4 shadow mb-4">
          {seat.rows.map((row) => (
            <div key={row.rowLabel} className="mb-4">
              <h3 className="text-xl font-semibold mb-2">
                {row.rowLabel}
              </h3>

              <div className="flex flex-wrap gap-2">
                {row.seats.map((s) => (
                  <span
                    key={s.number}
                    className={`px-3 py-1 rounded-2xl text-sm ${
                      s.available
                        ? "border border-green-800 text-green-800"
                        : "border border-red-500 text-red-500"
                    }`}
                  >
                    {row.rowLabel}
                    {s.number}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      ))}
      <div className="text-black text-right">
        <span className="inline-block w-4 h-4 bg-green-800 border border-green-800 mr-2 rounded-full"></span> Available
        <span className="inline-block w-4 h-4 bg-red-500 border border-red-500 ml-4 mr-2 rounded-full"></span> Booked
      </div>
    </div>
  );
};

export default SeatDetails;