import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1 className="text-4xl font-bold text-center">Movie Database Explorer & Seat Preview Application</h1>
      <Link href="/movies" className="mt-6 text-xl text-blue-600 underline">
        Go to Movies
      </Link>
      <p className="mt-4 text-lg">Discover and explore your favorite movies!</p>
    </div>
  );
}
