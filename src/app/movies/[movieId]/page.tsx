import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Movie, Review } from "../types/types";

const getMovies = async (movieId:number) => {
    const response =  await fetch(`${process.env.NEXT_PUBLIC_API_URL}/movies/${movieId}`);
    if(response.status === 404){
        notFound(); 
    }
     
    if (!response.ok) {
      throw new Error("Failed to fetch movie details");
    }
    const movies =  await response.json();
    return movies;
}

const getReviews = async (movieId: number) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/reviews?movieId=${movieId}`);
    const data = await response.json();
    return data;
}

const printStar = (count: number): string => {
  let starOutput = "";

  for (let i = 1; i <= count; i++) {
    starOutput += "⭐";
  }

  return starOutput;
};


const MovieDetails = async ({
    params,
}:{
    params : Promise<{movieId : number}>,
}) => {
  const { movieId } = await params;
  const reviews:Review[] = await getReviews(movieId);
  const movie:Movie = await getMovies(movieId);

  return (
    <div className="p-2 border rounded-lg shadow w-3xl mx-auto">
        <Link href="/movies" className="text-blue-600 underline mb-4 inline-block">
            &larr; Back
        </Link>
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold mb-6">{movie.title}</h2>
        <Image src={movie.posterUrl} alt={movie.title} width={250} height={250} className="mb-4 rounded mx-auto items-center"/>
        <p className="text-gray-700 mb-4">{movie.description}</p>
        <p className="text-gray-600 mb-2"><strong>Genre:</strong> {movie.genre}</p>
        <p className="text-gray-600 mb-2"><strong>Rating:</strong> {movie.rating} ⭐</p>
        <p className="text-gray-600 mb-2"><strong>Duration:</strong> {movie.duration}</p>
        <div className="mt-4">
            <h3 className="text-xl font-semibold mb-2 text-gray-600">Cast:</h3>
            {movie.cast.join(", ")}
        </div>
        <Link href={`/movies/${movieId}/theatres`} className="bg-blue-500 text-white mt-4 inline-block p-2 rounded hover:bg-blue-700 transition">
            Book Now &rarr; 
        </Link>
        <Link href={`/movies/${movieId}/reviews/new`} className="bg-blue-500 text-white mt-4 inline-block p-2 rounded hover:bg-blue-700 transition ml-2">
            + Add Review
        </Link>
      </div>
        {reviews && reviews.length > 0 && (
        <div className="mt-6 border-t pt-2">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold mb-1 text-gray-600">Reviews:</h3>
            </div>
            <ul>
                {reviews.map((review) => (
                    <li key={review.id} className="mb-2 pb-2">
                        <p className="text-gray-800"><strong>{review.userName}</strong> rated it {printStar(review.rating)}</p>
                        <p className="text-gray-600">{review.comment}</p>
                    </li>
                ))}
            </ul>
        </div>
        )}
    </div>
  )
}

export default MovieDetails