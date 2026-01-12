export type Theatre = {
    id: number;
    name: string;
    location: string;
    movieId: number;
    shows: string[];
}

export type Movie = {
    id: number;
    title: string;
    genre: string;
    rating: number;
    duration: string;
    posterUrl: string;
    description: string;
    cast: string[];
}

export type MovieAdd = {
  title: string;
  genre: string;
  rating: number;
  duration: string;
  description: string;
  posterUrl: string;
  cast: string[];
}

export type Seats = {
    number: number;
    available: boolean;
}

export type Row = {
    rowLabel: string;
    seats: Seats[];
}

export type Seat = {
    id: number;
    theatreId: number;
    rows: Row[];
} 

export type Review = {
    id: number;
    movieId: number;
    userName: string;
    rating: number;
    comment: string;
}

export type ReviewAdd = {
    movieId: number;
    userName: string;
    rating: number;
    comment: string;
}