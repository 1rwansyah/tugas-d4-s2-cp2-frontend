import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
}

export default function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Card className="hover:scale-105 transition-transform shadow-lg">
      <CardHeader>
        <CardTitle>{movie.Title}</CardTitle>
      </CardHeader>
      <CardContent>
        <img src={movie.Poster} alt={movie.Title} className="w-full h-60 object-cover rounded-md" />
        <p className="mt-2 text-sm text-gray-500">{movie.Year}</p>
      </CardContent>
    </Card>
  );
}
