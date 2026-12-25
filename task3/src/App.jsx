import { useState } from "react";

function Card({ title, year, genre, rating }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <p>Year: {year}</p>
      <p>Genre: {genre}</p>
      <p>Rating: {rating}/10</p>
    </div>
  );
}

const movies = [
  { id: 1, title: "Inception", year: 2010, genre: "Sci-Fi", rating: 8.8 },
  { id: 2, title: "The Dark Knight", year: 2008, genre: "Action", rating: 9.0 },
  { id: 3, title: "Interstellar", year: 2014, genre: "Sci-Fi", rating: 8.7 },
  { id: 4, title: "Parasite", year: 2019, genre: "Thriller", rating: 8.5 },
  { id: 5, title: "Avengers: Doomsday", year: 2026, genre: "Action", rating: 9.1 },
];

const genres = ["All", ...new Set(movies.map((movie) => movie.genre))];

function App() {
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesGenre =
      selectedGenre === "All" || movie.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  return (
    <main>
      <h1>Movie Explorer</h1>

      <input
        className="search"
        type="text"
        placeholder="Search movies..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <div className="filters">
        {genres.map((genre) => (
          <button
            key={genre}
            className={genre === selectedGenre ? "chip active" : "chip"}
            onClick={() => setSelectedGenre(genre)}
          >
            {genre}
          </button>
        ))}
      </div>

      <p>
        Showing {filteredMovies.length} of {movies.length} movies
      </p>

      {filteredMovies.length === 0 ? (
        <p>No movies match your search.</p>
      ) : (
        <div className="grid">
          {filteredMovies.map((movie) => (
            <Card
              key={movie.id}
              title={movie.title}
              year={movie.year}
              genre={movie.genre}
              rating={movie.rating}
            />
          ))}
        </div>
      )}
    </main>
  );
}

export default App;