import { Row, Col, Button } from "antd";
import { Link } from "react-router-dom";
import { MovieCard } from "../../components/movieCard/movieCard";
import { useGetMovies } from "../../../application/queries/get-movies/useGetMovies";

export default function Home() {
  const { data, isLoading, isError } = useGetMovies();

  if (isLoading) return <div>Carregando...</div>;
  if (isError)  return <div>Erro ao carregar filmes</div>;

  return (
    <div className="container">
      <div style={{
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', marginBottom: 24
      }}>
        <h1>Filmes Populares</h1>
        <Button type="primary">
          <Link to="/favorites" style={{ color: 'inherit' }}>
            Ver Favoritos
          </Link>
        </Button>
      </div>
      <Row gutter={[24, 24]}>
        {data?.results.map((movie) => (
          <Col key={movie.id} span={6}>
            <MovieCard movie={movie} />
          </Col>
        ))}
      </Row>
    </div>
  );
}
