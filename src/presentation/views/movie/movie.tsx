import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getMovieById } from "../../../infrastructure/movies/service";
import type { MovieDetail } from "../../../domain/entities/movie-detail";
import { Col, Row } from "antd";

export function Movie() {
    const [movie, setMovie] = useState<MovieDetail | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const { movieId } = useParams<{ movieId: string }>();

    useEffect(() => {
        const getMovie = async () => {
            if (!movieId) {
                setError("ID do filme não encontrado");
                setLoading(false);
                return;
            }
            
            try {
                setLoading(true);
                const { data } = await getMovieById(movieId);
                setMovie(data);
            } catch (error) {
                console.error('Erro ao buscar filme:', error);
                setError('Erro ao carregar detalhes do filme');
            } finally {
                setLoading(false);
            }
        };

        getMovie();
    }, [movieId]);

    if (loading) return <div>Carregando...</div>;
    if (error) return <div>Erro: {error}</div>;
    if (!movie) return <div>Filme não encontrado</div>;

    return (
        <section className="movie-detail">
            <div className="container">
                <Row>
                    <Col span={24}>
                        <h1>{movie.title}</h1>
                        {movie.poster_path && (
                            <img
                                src={`https://image.tmdb.org/t/p/w400${movie.poster_path}`}
                                alt={movie.title}
                            />
                        )}
                        <p>{movie.overview}</p>
                        <p><strong>Data de Lançamento:</strong> {movie.release_date}</p>
                        <p><strong>Nota:</strong> {movie.vote_average}/10</p>
                    </Col>
                </Row>
            </div>
        </section>
    );
}
