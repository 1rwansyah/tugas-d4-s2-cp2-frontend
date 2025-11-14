import React from "react";
import { Card } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { CardTitle } from "@/components/ui/card";
import { CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
}

export default function MovieCard({ movie }: { movie: Movie }) {
  const navigate = useNavigate();

  return (
    <Card className="cursor-pointer hover:scale-105 transition-transform">
      <CardHeader className="p-0">
        <img
          src={movie.Poster === "N/A" ? "https://via.placeholder.com/300x420?text=No+Image" : movie.Poster}
          alt={movie.Title}
          className="w-full h-60 object-cover rounded-t-md"
          onClick={() => navigate(`/movie/${movie.imdbID}`)}
        />
      </CardHeader>

      <CardContent>
        <CardTitle className="text-sm">{movie.Title}</CardTitle>
        <p className="text-xs text-gray-500">{movie.Year}</p>
      </CardContent>
    </Card>
  );
}
