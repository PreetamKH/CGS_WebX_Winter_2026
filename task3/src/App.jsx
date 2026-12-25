import { useEffect, useState } from "react";

const API_URL = "https://api.tvmaze.com/shows?page=0";

function Page({ children }) {
  return (
    <div className="min-h-screen bg-slate-100 p-4 font-sans text-slate-800">
      <main className="mx-auto max-w-5xl">
        <h1 className="mb-6 text-center text-3xl font-bold">Show Explorer</h1>
        {children}
      </main>
    </div>
  );
}

function Card({ title, year, genres, rating, image }) {
  return (
    <div className="flex flex-col rounded-xl bg-white p-4 shadow-md transition hover:-translate-y-1 hover:shadow-lg">
      {image ? (
        <img
          className="mb-2 aspect-[2/3] w-full rounded-lg object-cover"
          src={image}
          alt={title + " poster"}
          loading="lazy"
        />
      ) : (
        <div className="mb-2 flex aspect-[2/3] w-full items-center justify-center rounded-lg bg-gray-200 text-gray-500">
          No image
        </div>
      )}
      <h2 className="my-2 text-lg font-semibold">{title}</h2>
      <p className="text-sm text-gray-600">Year: {year}</p>
      <p className="text-sm text-gray-600">
        Genres: {genres.length > 0 ? genres.join(", ") : "None listed"}
      </p>
      <p className="text-sm font-medium text-amber-600">
        ★ {rating ?? "N/A"}
      </p>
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
      <Page>
        <p className="rounded-lg bg-amber-50 p-4 text-center text-amber-800">
          Loading shows...
        </p>
      </Page>
    );
  }

  if (error) {
    return (
      <Page>
        <p className="rounded-lg bg-red-50 p-4 text-center text-red-700">
          {error}
        </p>
      </Page>
    );
  }

  return (
    <Page>
      <input
        className="mb-4 w-full rounded-md border border-slate-300 bg-white p-3 text-base outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200"
        type="text"
        placeholder="Search shows..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <div className="mb-4 flex flex-wrap gap-2">
        {genres.map((genre) => (
          <button
            key={genre}
            className={
              genre === selectedGenre
                ? "cursor-pointer rounded-full border border-blue-600 bg-blue-600 px-3.5 py-1.5 text-sm text-white"
                : "cursor-pointer rounded-full border border-blue-600 bg-white px-3.5 py-1.5 text-sm text-blue-600 hover:bg-blue-50"
            }
            onClick={() => setSelectedGenre(genre)}
          >
            {genre}
          </button>
        ))}
      </div>

      <p className="mb-4 text-sm text-slate-500">
        Showing {filteredShows.length} of {shows.length} shows
      </p>

      {filteredShows.length === 0 ? (
        <p className="py-8 text-center text-slate-500">
          No shows match your search.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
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
    </Page>
  );
}

export default App;