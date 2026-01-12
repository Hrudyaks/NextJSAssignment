"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 p-10">
      <h2 className="text-2xl font-bold text-red-600">
        Something went wrong 😢
      </h2>

      <p className="text-gray-600">{error.message}</p>

      <button
        onClick={reset}
        className="rounded bg-blue-600 px-4 py-2 text-white"
      >
        Try again
      </button>
    </div>
  );
}
