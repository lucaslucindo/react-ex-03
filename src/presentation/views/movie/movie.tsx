import { Col, Row } from "antd";
import { useGetMovieById } from "../../../application/queries/get-movie-by-id/useGetMovieById";

export default function Movie() {
  const { data: movie, isLoading, isError } = useGetMovieById();

  if (isLoading) return <div>Carregando...</div>;
  if (isError) return <div>Erro ao carregar detalhes do filme</div>;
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