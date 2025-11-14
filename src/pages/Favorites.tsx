import { useState } from "react";
import { Button } from "../components/ui/button";
import { useAuth } from "../hooks/useAuth";

interface Movie {
  id: string;
  title: string;
  poster_path: string;
  description?: string;
}

const getInitialFavorites = (): Movie[] => {
  return JSON.parse(localStorage.getItem("favorites") || "[]") as Movie[];
};

export default function Favorites() {
  const { token } = useAuth();
  const [favorites, setFavorites] = useState<Movie[]>(getInitialFavorites);

  const handleRemove = (id: string) => {
    const updated = favorites.filter((movie) => movie.id !== id);
    localStorage.setItem("favorites", JSON.stringify(updated));
    setFavorites(updated);
  };

  if (!token)
    return <p className="text-center mt-10 text-red-500">Login dulu untuk melihat favorites.</p>;

  if (favorites.length === 0)
    return <p className="text-center mt-10 text-gray-500">No favorite movies yet.</p>;

  return (
    <div className="max-w-7xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Your Favorites</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {favorites.map((movie) => (
          <div
            key={movie.id}
            className="border rounded overflow-hidden shadow hover:shadow-lg transition duration-200"
          >
            <img
              src={movie.poster_path}
              alt={movie.title}
              className="w-full h-60 object-cover"
            />
            <div className="p-2 font-semibold text-center">{movie.title}</div>
            <Button
              className="m-2 bg-red-500 hover:bg-red-600"
              onClick={() => handleRemove(movie.id)}
            >
              Remove
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
