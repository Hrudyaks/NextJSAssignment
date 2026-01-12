"use client";

import { addMovie } from "@/app/actions/actions";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { MovieAdd } from "../types/types";

const AddMoviePage = () => {

  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<MovieAdd>();

  const [success, setSuccess] = useState(false);

  const onSubmit = async (data: MovieAdd) => {
    setSuccess(false);
    await addMovie(data);
    setSuccess(true);
    reset();
    router.push('/movies');
  };

  return (
    <div className="p-8 border rounded-lg shadow max-w-2xl mx-auto">
      <Link href="/movies" className="text-blue-600 underline mb-4 inline-block">
        &larr; Back
      </Link>

      <h2 className="text-2xl font-bold mb-4 text-center">
        Add New Movie
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl">
        {/* Title */}
        <div className="mb-4">
          <label className="block font-semibold mb-2">Title</label>
          <input
            className="w-full border rounded px-3 py-2"
            {...register("title", { required: "Title is required" })}
          />
          {errors.title && (
            <p className="text-red-500 text-sm">{errors.title.message}</p>
          )}
        </div>

        {/* Genre */}
        <div className="mb-4">
          <label className="block font-semibold mb-2">Genre</label>
          <input
            className="w-full border rounded px-3 py-2"
            {...register("genre", { required: "Genre is required" })}
          />
          {errors.genre && (
            <p className="text-red-500 text-sm">{errors.genre.message}</p>
          )}
        </div>

        {/* Rating */}
        <div className="mb-4">
          <label className="block font-semibold mb-2">Rating</label>
          <input
            type="number"
            className="w-full border rounded px-3 py-2"
            {...register("rating", {
              required: "Rating is required",
              min: { value: 1, message: "Minimum rating is 1" },
              max: { value: 10, message: "Maximum rating is 10" },
            })}
          />
          {errors.rating && (
            <p className="text-red-500 text-sm">{errors.rating.message}</p>
          )}
        </div>

        {/* Duration */}
        <div className="mb-4">
          <label className="block font-semibold mb-2">Duration</label>
          <input
            className="w-full border rounded px-3 py-2"
            {...register("duration", {
              required: "Duration is required",
            })}
          />
          {errors.duration && (
            <p className="text-red-500 text-sm">{errors.duration.message}</p>
          )}
        </div>

        {/* Description */}
        <div className="mb-4">
          <label className="block font-semibold mb-2">Description</label>
          <textarea
            className="w-full border rounded px-3 py-2"
            {...register("description", {
              required: "Description is required",
              minLength: {
                value: 20,
                message: "Description must be at least 20 characters",
      },
            })}
          />
          {errors.description && (
            <p className="text-red-500 text-sm">
              {errors.description.message}
            </p>
          )}
        </div>


        {/* Poster URL */}
        <div className="mb-4">
          <label className="block font-semibold mb-2">Poster URL</label>
          <input
            className="w-full border rounded px-3 py-2"
            {...register("posterUrl", {
              required: "Poster URL is required",
              pattern: {
                value: /^https?:\/\/.+/i,
                message: "Enter a valid URL",
              },
            })}
          />
          {errors.posterUrl && (
            <p className="text-red-500 text-sm">
              {errors.posterUrl.message}
            </p>
          )}
        </div>

        {/* Cast */}
        <div className="mb-4">
          <label className="block font-semibold mb-2">Cast (comma separated)</label>
          <input
            className="w-full border rounded px-3 py-2"
            {...register("cast", {
              required: "Cast is required",
              setValueAs: (value: string) =>
                      value.split(",").map((c) => c.trim()).filter(Boolean),
            })}
          />
          {errors.cast && (
            <p className="text-red-500 text-sm">{errors.cast.message}</p>
          )}
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Movie
        </button>

        {success && (
          <p className="text-green-600 text-center mt-3">
            Movie added successfully!
          </p>
        )}
      </form>
    </div>
  );
};

export default AddMoviePage;