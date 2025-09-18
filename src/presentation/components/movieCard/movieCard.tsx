import { Button, Card } from "antd";
import { StarOutlined, DeleteOutlined } from "@ant-design/icons";
import type { MovieSummary } from "../../../domain/entities/movie-summary";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../infrastructure/store/hooks";
import { addMovie, removeMovie } from "../../../infrastructure/store/features/favs";

interface MovieComponentProps { 
    movie: MovieSummary; 
}

export function MovieCard({ movie }: MovieComponentProps) {
    const dispatch = useAppDispatch();
    const favorites = useAppSelector((state) => state.favs.movies);
    
    function isMovieAdded(movie: MovieSummary): boolean {
        return favorites.some((m) => m.id === movie.id);
    }

    const handleToggleFavorite = () => {
        if (isMovieAdded(movie)) {
            dispatch(removeMovie(movie));
        } else {
            dispatch(addMovie(movie));
        }
    };

    return (
        <Card title={movie.title} style={{ marginBottom: 16 }}>
            <div className="movie-item">
                <div style={{ marginBottom: 12 }}>
                    <img
                        src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                        alt={movie.title}
                        style={{ width: '100%', height: 'auto' }}
                    />
                </div>
                <div style={{ display: 'flex', gap: '8px', flexDirection: 'column' }}>
                    <Button type="primary">
                        <Link to={`/movie/${movie.id}`} style={{ color: 'inherit' }}>
                            Ver detalhes
                        </Link>
                    </Button>
                    <Button 
                        onClick={handleToggleFavorite}
                        icon={isMovieAdded(movie) ? <DeleteOutlined /> : <StarOutlined />}
                        danger={isMovieAdded(movie)}
                    >
                        {isMovieAdded(movie) ? 'Remover dos Favoritos' : 'Favoritar'}
                    </Button>
                </div>
            </div>
        </Card>
    );
}
