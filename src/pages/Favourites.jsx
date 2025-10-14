import "../css/favourites.css";
import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from "../components/MovieCard";

function Favourites() {
    const { favorites } = useMovieContext();

    if (favorites.length === 0) {
        return (
            <div className="favourites-empty">
                <h2>No favourite Movies yet</h2>
                <p>Start adding movies to your favourites</p>
            </div>
        );
    }

    return (
        <div>
            <h2>Your Favourite Movies</h2>
            <div className="movies-grid">
                {favorites.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </div>
    );
}

export default Favourites;
