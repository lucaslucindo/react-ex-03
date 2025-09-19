import { Card, Col, Row, Empty } from "antd";
import { DeleteOutlined } from '@ant-design/icons';
import { useAppDispatch, useAppSelector } from "../../../infrastructure/store/hooks";
import { removeMovie } from "../../../infrastructure/store/features/favs";

const { Meta } = Card;

export default function Favs() {
    const dispatch = useAppDispatch();
    const favorites = useAppSelector((state) => state.favs.movies);

    if (favorites.length === 0) {
        return (
            <div className="container">
                <Empty description="Nenhum filme favorito encontrado" />
            </div>
        );
    }

    return (
        <div className="container">
            <h1>Meus Filmes Favoritos</h1>
            <Row gutter={[24, 24]}>
                {favorites.map((movie) => (
                    <Col key={movie.id} span={6}>
                        <Card
                            hoverable
                            cover={
                                <img
                                    alt={movie.title}
                                    src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                                    style={{ height: '300px', objectFit: 'cover' }}
                                />
                            }
                            actions={[
                                <DeleteOutlined 
                                    key="delete"
                                    onClick={() => dispatch(removeMovie(movie))}
                                    style={{ color: 'red' }}
                                />,
                            ]}
                        >
                            <Meta title={movie.title} description={movie.overview.substring(0, 100) + '...'} />
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    );
}
