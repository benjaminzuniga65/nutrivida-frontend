import { useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import Boton from '../atoms/Boton'
import EnlaceVolver from '../atoms/EnlaceVolver'
import BotonFavorito from '../atoms/BotonFavorito'
import Imagen from '../atoms/Imagen'
import MensajeAccion from '../atoms/MensajeAccion'
import TituloSeccion from '../atoms/TituloSeccion'
import TextoSeccion from '../atoms/TextoSeccion'
import InfoAdicional from '../molecules/InfoAdicional'
import SelectorSesiones from '../molecules/SelectorSesiones'
import TotalCaja from '../molecules/TotalCaja'
import { CATEGORIAS, MODALIDADES, etiquetaDe } from '../../data/planes'
import { useCarrito } from '../../context/CarritoContext'
import { useFavoritos } from '../../context/FavoritosContext'
import { formatearPrecio } from '../../utils/formato'

// Detalle de un plan (antes detalleCatalogo.html + scriptDetalleCat.js)
export default function DetallePlan({ plan }) {
    const [sesiones, setSesiones] = useState(1)
    const [mensaje, setMensaje] = useState('')
    const { agregar } = useCarrito()
    const { esFavorito, alternarFavorito } = useFavoritos()

    const reservar = () => {
        agregar(plan, sesiones)
        setMensaje(
            `¡Listo! Reservaste ${sesiones} sesión(es) de "${plan.nombre}" por un total de ${formatearPrecio(plan.precio * sesiones)}.`,
        )
    }

    return (
        <section className="seccion" id="detalle">
            {/* Imagen e información lado a lado desde 768 px (md); en celular una sobre otra */}
            <Row className="g-4 detalle-producto">
                <Col md={5}>
                    <div className="detalle-imagen">
                        <Imagen src={plan.imagen} alt={plan.nombre} />
                    </div>
                </Col>

                <Col md={7} className="detalle-info">
                    <TituloSeccion>{plan.nombre}</TituloSeccion>
                    <ul className="detalle-datos">
                        <li>{etiquetaDe(CATEGORIAS, plan.categoria)}</li>
                        <li>{etiquetaDe(MODALIDADES, plan.modalidad)}</li>
                        <li>{plan.duracion} min por sesión</li>
                    </ul>
                    <TextoSeccion>{plan.descripcion}</TextoSeccion>
                    <p className="detalle-precio">{formatearPrecio(plan.precio)} / sesión</p>

                    {plan.infoAdicional && <InfoAdicional texto={plan.infoAdicional} />}

                    <SelectorSesiones
                        cantidad={sesiones}
                        onRestar={() => setSesiones((actual) => Math.max(1, actual - 1))}
                        onSumar={() => setSesiones((actual) => actual + 1)}
                    />

                    <TotalCaja total={plan.precio * sesiones} />

                    <div className="acciones-detalle">
                        <Boton onClick={reservar}>Reservar plan</Boton>
                        <BotonFavorito
                            activo={esFavorito(plan.id)}
                            onClick={() => alternarFavorito(plan.id)}
                            nombre={plan.nombre}
                        />
                    </div>
                    <MensajeAccion id="mensaje-reserva">{mensaje}</MensajeAccion>
                    {mensaje && (
                        <Boton to="/carrito" variante="secundario">
                            Ir al carrito
                        </Boton>
                    )}

                    <div>
                        <EnlaceVolver to="/productos">← Volver al catálogo</EnlaceVolver>
                    </div>
                </Col>
            </Row>
        </section>
    )
}
