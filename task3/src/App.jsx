import { useEffect, useState } from "react";

const API_URL = "https://api.tvmaze.com/shows?page=0";

function Card({ title, year, genres, rating, image }) {
  return (
    <div className="card">
      {image ? (
        <img className="poster" src={image} alt={title + " poster"} loading="lazy" />
      ) : (
        <div className="poster placeholder">No image</div>
      )}
      <h2>{title}</h2>
      <p>Year: {year}</p>
      <p>Genres: {genres.length > 0 ? genres.join(", ") : "None listed"}</p>
      <p>Rating: {rating ?? "N/A"}</p>
    </div>
  );
}

function App() {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");

  useEffect(() => {
    const controller = new AbortController();

    async function loadShows() {
      try {
        const res = await fetch(API_URL, { signal: controller.signal });
        if (!res.ok) {
          throw new Error("Request failed (status " + res.status + ")");
        }
        const data = await res.json();
        setShows(data);
      } catch (err) {
        if (err.name === "AbortError") return;
        if (err instanceof TypeError) {
          setError("Network error. Check your internet connection.");
        } else {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadShows();

    return () => controller.abort();
  }, []);

  const allGenres = new Set(shows.flatMap((show) => show.genres));
  const genres = ["All", ...[...allGenres].sort()];

  const filteredShows = shows.filter((show) => {
    const matchesSearch = show.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesGenre =
      selectedGenre === "All" || show.genres.includes(selectedGenre);
    return matchesSearch && matchesGenre;
  });

  if (loading) {
    return (
      <main>
        <h1>Show Explorer</h1>
        <p className="message">Loading shows...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main>
        <h1>Show Explorer</h1>
        <p className="message error">{error}</p>
      </main>
    );
  }

  return (
    <main>
      <h1>Show Explorer</h1>

      <input
        className="search"
        type="text"
        placeholder="Search shows..."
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
        Showing {filteredShows.length} of {shows.length} shows
      </p>

      {filteredShows.length === 0 ? (
        <p>No shows match your search.</p>
      ) : (
        <div className="grid">
          {filteredShows.map((show) => (
            <Card
              key={show.id}
              title={show.name}
              year={show.premiered ? show.premiered.slice(0, 4) : "Unknown"}
              genres={show.genres}
              rating={show.rating.average}
              image={show.image ? show.image.medium : null}
            />
          ))}
        </div>
      )}
    </main>
  );
}

export default App;