"use client";

import { addReview } from "@/app/actions/actions";
import { ReviewAdd } from "@/app/movies/types/types";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { use, useOptimistic, useActionState } from "react";
import { useForm } from "react-hook-form";
import { startTransition } from "react";

const AddReview = ({
  params,
}: {
  params: Promise<{ movieId: number }>;
}) => {
  const { movieId } = use(params);
  const router = useRouter();

  const [state, formAction, isPending] = useActionState(addReview, {
    error: null,
  });

  const [optimisticReviews, addOptimisticReview] = useOptimistic<
    ReviewAdd[],
    ReviewAdd
  >([], (state, newReview) => [...state, newReview]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ReviewAdd>();

  const onSubmit = handleSubmit((data) => {
    const review: ReviewAdd = {
      ...data,
      movieId,
    };

    startTransition(()=>{
        addOptimisticReview(review);
        formAction(review);
    })

    reset();

    router.push(`/movies/${movieId}/`)
    
  });

  return (
    <div className="p-8 border rounded-lg shadow max-w-2xl mx-auto">
      <Link
        href={`/movies/${movieId}`}
        className="text-blue-600 underline mb-4 inline-block"
      >
        &larr; Back
      </Link>

      <h2 className="text-2xl font-bold mb-4 text-center">
        Add a New Review
      </h2>

      {optimisticReviews.map((review, index) => (
        <div
          key={index}
          className="border rounded p-3 mb-4 bg-gray-50 animate-pulse"
        >
          <p className="font-bold">{review.userName}</p>
          <p>⭐ {review.rating}</p>
          <p className="text-sm">{review.comment}</p>
        </div>
      ))}

      {/* ---------- Error ---------- */}
      {state.error && (
        <p className="text-red-600 mb-4">{state.error}</p>
      )}

      {/* ---------- Form ---------- */}
      <form onSubmit={onSubmit}>
        {/* User Name */}
        <div className="mb-4">
          <label className="block font-semibold mb-2">User Name</label>
          <input
            className="w-full border rounded px-3 py-2"
            {...register("userName", {
              required: "User name is required",
              minLength: { value: 3, message: "Min 3 characters" },
            })}
          />
          {errors.userName && (
            <p className="text-red-500 text-sm">
              {errors.userName.message}
            </p>
          )}
        </div>

        {/* Rating */}
        <div className="mb-4">
          <label className="block font-semibold mb-2">Rating</label>
          <input
            type="number"
            className="w-full border rounded px-3 py-2"
            {...register("rating", {
              required: true,
              min: 1,
              max: 5,
            })}
          />
        </div>

        {/* Comment */}
        <div className="mb-4">
          <label className="block font-semibold mb-2">Comment</label>
          <textarea
            rows={5}
            className="w-full border rounded px-3 py-2"
            {...register("comment", {
              required: true,
              minLength: 10,
            })}
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {isPending ? "Submitting..." : "Submit Review"}
        </button>
      </form>
    </div>
  );
};

export default AddReview;