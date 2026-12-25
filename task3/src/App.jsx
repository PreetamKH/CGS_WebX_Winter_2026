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

function App() {
  return (
    <main>
      <h1>Movie Explorer</h1>
      <div className="grid">
        {movies.map((movie) => (
          <Card
            key={movie.id}
            title={movie.title}
            year={movie.year}
            genre={movie.genre}
            rating={movie.rating}
          />
        ))}
      </div>
    </main>
  );
}

export default App;