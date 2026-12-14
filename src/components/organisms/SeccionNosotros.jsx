import { Col, Row } from 'react-bootstrap'
import TituloSeccion from '../atoms/TituloSeccion'
import TextoSeccion from '../atoms/TextoSeccion'
import FotoNosotros from '../molecules/FotoNosotros'
import { FOTOS_NOSOTROS } from '../../data/inicio'

// Fotos del equipo: una debajo de otra en celular y las 3 en una fila desde 768 px (md)
export default function SeccionNosotros() {
    return (
        <section className="seccion" id="nosotros">
            <TituloSeccion>Quiénes somos</TituloSeccion>
            <TextoSeccion>
                Nuestro equipo de cuatro nutricionistas atiende pacientes con objetivos muy distintos. La mayoría
                llega por recomendación de otro paciente o derivación médica, y vuelve cada 15 o 30 días para una
                sesión de control.
            </TextoSeccion>
            <Row xs={1} md={3} className="g-3">
                {FOTOS_NOSOTROS.map((foto) => (
                    <Col key={foto.src}>
                        <FotoNosotros src={foto.src} alt={foto.alt} />
                    </Col>
                ))}
            </Row>
        </section>
    )
}
