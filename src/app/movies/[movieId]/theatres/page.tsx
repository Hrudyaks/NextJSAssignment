import { notFound } from "next/navigation";
import Link from "next/link";
import { Movie, Theatre } from "../../types/types";

const getTheatreList = async (movieId:string) => {
    const response =  await fetch(`${process.env.NEXT_PUBLIC_API_URL}/theatres?movieId=${movieId}`);
    if(response.status === 404){
        notFound(); 
    }
    if (!response.ok) {
      throw new Error("Failed to fetch theatre details");
    }
    const theatres: Theatre[] =  await response.json();
    if(theatres.length === 0){
        notFound(); 
    }
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/movies/${movieId}`);
    const movies: Movie = await res.json();
    const data = {
        theatres: await theatres,
        movies: await movies
    }
    return data;
}

const TheatrePage = async ({
    params
}:{
    params: Promise<{movieId: string}>;
}) => {
    const { movieId } = await params;
    const {theatres, movies} = await getTheatreList(movieId);

  return (
    <div className="p-8">
        <Link href={`/movies/${movieId}`} className="text-blue-600 underline mb-4 inline-block">
            &larr; Back
        </Link>
        <h2 className="text-3xl font-bold mb-6">Theatres available for the movie {movies.title}</h2>
        {theatres.map(theatre => (
            <div key={theatre.id} className="border rounded-lg p-4 shadow mb-4">
                <h3 className="text-xl font-semibold mb-2">{theatre.name}</h3>
                <p className="text-gray-600 mb-1">{theatre.location}</p>
                <div className="mt-2">
                    <h4 className="font-semibold mb-1">Showtimes:</h4>
                    <div className="flex flex-wrap gap-2">
                        {theatre.shows.map((show, index) => (
                            <Link key={index} href={`/movies/${movieId}/theatres/${theatre.id}/seats`} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                                {show}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        ))}
    </div>
  )
}

export default TheatrePage