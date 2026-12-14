import { Col, Row } from 'react-bootstrap'
import TarjetaPlan from '../molecules/TarjetaPlan'
import { useFavoritos } from '../../context/FavoritosContext'

// Grilla de Bootstrap: 1 columna en celular, 2 desde 576 px (sm) y 3 desde 992 px (lg)
export default function GrillaPlanes({ planes }) {
    const { esFavorito, alternarFavorito } = useFavoritos()

    if (planes.length === 0) {
        return <p className="sin-resultados">No encontramos planes con esos filtros.</p>
    }

    return (
        <Row xs={1} sm={2} lg={3} className="g-4 grid-productos">
            {planes.map((plan) => (
                <Col key={plan.id}>
                    <TarjetaPlan
                        plan={plan}
                        esFavorito={esFavorito(plan.id)}
                        onAlternarFavorito={alternarFavorito}
                    />
                </Col>
            ))}
        </Row>
    )
}
