import { useEffect, useState } from "react";
import { getMovies } from "../../../infrastructure/movies/service";
import { MovieCard } from "../../components/movieCard/movieCard";
import type { MovieSummary } from "../../../domain/entities/movie-summary";
import { Row, Col, Button } from "antd";
import { Link } from "react-router-dom";

export function Home() {
    const [movies, setMovies] = useState<MovieSummary[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                setLoading(true);
                const {
                    data: { results },
                } = await getMovies();
                setMovies(results);
            } catch (error) {
                console.error('Erro ao buscar filmes:', error);
                setError('Erro ao carregar filmes');
            } finally {
                setLoading(false);
            }
        };

        fetchMovies();
    }, []);

    if (loading) return <div>Carregando...</div>;
    if (error) return <div>Erro: {error}</div>;

    return (
        <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <h1>Filmes Populares</h1>
                <Button type="primary">
                    <Link to="/favorites" style={{ color: 'inherit' }}>
                        Ver Favoritos
                    </Link>
                </Button>
            </div>
            <Row gutter={[24, 24]}>
                {movies.map((movie) => (
                    <Col key={movie.id} span={6}>
                        <MovieCard movie={movie} />
                    </Col>
                ))}
            </Row>
        </div>
    );
}
