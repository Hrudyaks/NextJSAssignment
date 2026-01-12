import { Movie } from "./types/types";
import MovieItem from "./movie-item";
import Link from "next/link";

const Movies = async () => {
    await new Promise(resolve => setTimeout(resolve, 1000)); 
   const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/movies`);
   const movies: Movie[] = await response.json();

  return (
    <div className="p-8">
        <h2 className="text-3xl font-bold mb-6">Movies List</h2>
        <ul className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {movies.map(movie => (
                <MovieItem key={movie.id} movie={movie}/>
            ))}
            <li className="flex items-center justify-center border rounded-lg p-4 shadow hover:shadow-lg transition">
                <Link href="/movies/new" className="text-gray-600 text-lg font-semibold hover:text-black">
                    + Add
                </Link>
            </li>
        </ul>
    </div>
  )
}

export default Movies