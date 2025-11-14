// service untuk memanggil fake movie API
export const searchMovies = async (query: string) => {
  // simulasi delay 1 detik
  await new Promise((res) => setTimeout(res, 1000));

  const r = await fetch(`https://fake-movie-database-api.herokuapp.com/api?s=${encodeURIComponent(query)}`);
  const data = await r.json();
  return data.Search || [];
};

export const getMovieDetail = async (imdbID: string) => {
  try {
    const r = await fetch(`https://fake-movie-database-api.herokuapp.com/api?id=${encodeURIComponent(imdbID)}`);
    const data = await r.json();
    return data || null;
  } catch {
    return null;
  }
};
