import Image from "next/image"
import Link from "next/link"
import { Movie } from "./types/types"

const MovieItem = ({
  movie
}:{
  movie: Movie
}) => {
  
  return (
    <li key={movie.id} className="border rounded-lg p-4 shadow hover:shadow-lg transition">
        <Image src={movie.posterUrl} alt={movie.title} width={200} height={300} className="mb-4 rounded"/>
        <h3 className="text-xl font-semibold mb-2">{movie.title}</h3>   
        <p className="text-gray-600 mb-1">Genre: {movie.genre}</p>
        <p className="text-gray-600 mb-1">Rating: {movie.rating} ⭐</p>
        <p className="text-gray-600 mb-1">Duration: {movie.duration}</p>
        <Link href={`/movies/${movie.id}`} className="mt-2 inline-block text-blue-600 underline">
            View Details
        </Link>
    </li>
  )
}

export default MovieItem