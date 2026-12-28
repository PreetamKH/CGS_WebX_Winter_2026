import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, ReactNode } from "react";
import { fetchJson } from "./api";
import { useLocalStorage } from "./useLocalStorage";
import type { FetchState, Show, SortOption } from "./types";
import { isNumberArray, isSortOption } from "./types";

const API_URL = "https://api.tvmaze.com/shows?page=0";

function getErrorMessage(err: unknown): string {
  if (err instanceof TypeError) {
    return "Network error. Check your internet connection.";
  }
  if (err instanceof Error) {
    return err.message;
  }
  return "Something went wrong.";
}

function sortShows(shows: Show[], sortBy: SortOption): Show[] {
  if (sortBy === "rating") {
    return [...shows].sort(
      (a, b) => (b.rating.average ?? 0) - (a.rating.average ?? 0)
    );
  }
  if (sortBy === "name") {
    return [...shows].sort((a, b) => a.name.localeCompare(b.name));
  }
  return shows;
}

interface PageProps {
  children: ReactNode;
}

function Page({ children }: PageProps) {
  return (
    <div className="min-h-screen bg-slate-100 p-4 font-sans text-slate-800">
      <main className="mx-auto max-w-5xl">
        <h1 className="mb-6 text-center text-3xl font-bold">Show Explorer</h1>
        {children}
      </main>
    </div>
  );
}

interface CardProps {
  title: string;
  year: string;
  genres: string[];
  rating: number | null;
  image: string | null;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

function Card({
  title,
  year,
  genres,
  rating,
  image,
  isFavorite,
  onToggleFavorite,
}: CardProps) {
  return (
    <div className="relative flex flex-col rounded-xl bg-white p-4 shadow-md transition hover:-translate-y-1 hover:shadow-lg">
      <button
        onClick={onToggleFavorite}
        aria-pressed={isFavorite}
        aria-label={
          isFavorite
            ? "Remove " + title + " from favorites"
            : "Add " + title + " to favorites"
        }
        className="absolute right-6 top-6 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-xl shadow"
      >
        <span className={isFavorite ? "text-red-500" : "text-gray-400"}>
          {isFavorite ? "♥" : "♡"}
        </span>
      </button>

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
  const [state, setState] = useState<FetchState>({ status: "loading" });
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [showFavorites, setShowFavorites] = useState(false);
  const [favorites, setFavorites] = useLocalStorage<number[]>(
    "favorites",
    [],
    isNumberArray
  );
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadShows() {
      try {
        const shows = await fetchJson<Show[]>(API_URL, controller.signal);
        setState({ status: "success", shows });
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setState({ status: "error", message: getErrorMessage(err) });
      }
    }

    loadShows();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const input = searchRef.current;
      if (event.key === "/" && input && document.activeElement !== input) {
        event.preventDefault();
        input.focus();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function toggleFavorite(id: number) {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((favId) => favId !== id)
        : [...current, id]
    );
  }

  function handleSearchChange(event: ChangeEvent<HTMLInputElement>) {
    setSearch(event.target.value);
  }

  function handleSortChange(event: ChangeEvent<HTMLSelectElement>) {
    const value = event.target.value;
    if (isSortOption(value)) {
      setSortBy(value);
    }
  }

  if (state.status === "loading") {
    return (
      <Page>
        <p className="rounded-lg bg-amber-50 p-4 text-center text-amber-800">
          Loading shows...
        </p>
      </Page>
    );
  }

  if (state.status === "error") {
    return (
      <Page>
        <p className="rounded-lg bg-red-50 p-4 text-center text-red-700">
          {state.message}
        </p>
      </Page>
    );
  }

  const shows = state.shows;

  const allGenres = new Set(shows.flatMap((show) => show.genres));
  const genres = ["All", ...[...allGenres].sort()];

  const filteredShows = shows.filter((show) => {
    const matchesSearch = show.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesGenre =
      selectedGenre === "All" || show.genres.includes(selectedGenre);
    const matchesFavorites = !showFavorites || favorites.includes(show.id);
    return matchesSearch && matchesGenre && matchesFavorites;
  });

  const visibleShows = sortShows(filteredShows, sortBy);

  return (
    <Page>
      <div className="mb-4 flex flex-col gap-2 sm:flex-row">
        <input
          ref={searchRef}
          className="w-full rounded-md border border-slate-300 bg-white p-3 text-base outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200"
          type="text"
          placeholder='Search shows... (press "/" to jump here)'
          value={search}
          onChange={handleSearchChange}
        />
        <select
          className="rounded-md border border-slate-300 bg-white p-3 text-base"
          value={sortBy}
          onChange={handleSortChange}
          aria-label="Sort shows"
        >
          <option value="default">Sort: Default</option>
          <option value="rating">Sort: Rating</option>
          <option value="name">Sort: Name</option>
        </select>
      </div>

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

        <button
          aria-pressed={showFavorites}
          className={
            showFavorites
              ? "cursor-pointer rounded-full border border-red-500 bg-red-500 px-3.5 py-1.5 text-sm text-white"
              : "cursor-pointer rounded-full border border-red-500 bg-white px-3.5 py-1.5 text-sm text-red-500 hover:bg-red-50"
          }
          onClick={() => setShowFavorites(!showFavorites)}
        >
          ♥ Favorites ({favorites.length})
        </button>
      </div>

      <p className="mb-4 text-sm text-slate-500">
        Showing {visibleShows.length} of {shows.length} shows
      </p>

      {visibleShows.length === 0 ? (
        <p className="py-8 text-center text-slate-500">
          {showFavorites && favorites.length === 0
            ? "You have no favorites yet. Click a heart on any show to add one."
            : "No shows match your search."}
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {visibleShows.map((show) => (
            <Card
              key={show.id}
              title={show.name}
              year={show.premiered ? show.premiered.slice(0, 4) : "Unknown"}
              genres={show.genres}
              rating={show.rating.average}
              image={show.image ? show.image.medium : null}
              isFavorite={favorites.includes(show.id)}
              onToggleFavorite={() => toggleFavorite(show.id)}
            />
          ))}
        </div>
      )}
    </Page>
  );
}

export default App;