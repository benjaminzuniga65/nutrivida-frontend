import { Col, Row } from 'react-bootstrap'
import TituloSeccion from '../atoms/TituloSeccion'
import TarjetaEspecialidad from '../molecules/TarjetaEspecialidad'
import { ESPECIALIDADES } from '../../data/inicio'

// 4 tarjetas: 1 por fila en celular, 2 en tablet (sm) y las 4 juntas en escritorio (lg)
export default function SeccionEspecialidades() {
    return (
        <section className="seccion" id="especialidades">
            <TituloSeccion>Nuestras especialidades</TituloSeccion>
            <Row xs={1} sm={2} lg={4} className="g-3">
                {ESPECIALIDADES.map((especialidad) => (
                    <Col key={especialidad.titulo}>
                        <TarjetaEspecialidad {...especialidad} />
                    </Col>
                ))}
            </Row>
        </section>
    )
}
