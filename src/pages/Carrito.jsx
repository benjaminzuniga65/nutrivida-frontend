import { useState } from 'react'
import { Link } from 'react-router-dom'
import PlantillaPagina from '../components/templates/PlantillaPagina'
import ListaCarrito from '../components/organisms/ListaCarrito'
import ResumenPago from '../components/organisms/ResumenPago'
import AvisoFormulario from '../components/molecules/AvisoFormulario'
import Boton from '../components/atoms/Boton'
import TituloSeccion from '../components/atoms/TituloSeccion'
import { mensajeDeError } from '../api/cliente'
import { crearReserva } from '../api/reservasApi'
import { useAuth } from '../context/AuthContext'
import { useCarrito } from '../context/CarritoContext'
import useTitulo from '../hooks/useTitulo'
import { MEDIOS_PAGO, etiquetaDe } from '../data/planes'
import { formatearPrecio } from '../utils/formato'

// Carrito de compras / resumen de pago.
// Al pagar se envía POST /api/reservas con { medioPago, items: [{ planId, sesiones }] }.
// El total que se confirma es el que calcula el backend con los precios de MySQL.
export default function Carrito() {
    useTitulo('Carrito de compras — NutriVida')
    const { items, total, cantidadSesiones, cambiarSesiones, quitar, vaciar } = useCarrito()
    const { estaAutenticado } = useAuth()
    const [confirmacion, setConfirmacion] = useState(null)
    const [error, setError] = useState('')
    const [procesando, setProcesando] = useState(false)

    const pagar = async (medioPago) => {
        if (!estaAutenticado) {
            setError('Debes iniciar sesión para confirmar tu reserva.')
            return
        }
        setProcesando(true)
        setError('')
        try {
            const reserva = await crearReserva({
                medioPago,
                items: items.map((item) => ({ planId: item.id, sesiones: item.sesiones })),
            })
            setConfirmacion({
                numero: reserva.id,
                sesiones: reserva.detalles.reduce((suma, detalle) => suma + detalle.sesiones, 0),
                total: reserva.total,
                medio: etiquetaDe(MEDIOS_PAGO, reserva.medioPago),
            })
            vaciar()
        } catch (e) {
            setError(mensajeDeError(e, 'No se pudo registrar la reserva'))
        } finally {
            setProcesando(false)
        }
    }

    return (
        <PlantillaPagina>
            <section className="seccion">
                <TituloSeccion>Carrito de compras</TituloSeccion>

                {confirmacion && (
                    <>
                        <AvisoFormulario variante="success">
                            ¡Reserva N° {confirmacion.numero} confirmada! {confirmacion.sesiones} sesión(es) por{' '}
                            {formatearPrecio(confirmacion.total)}, pagadas con {confirmacion.medio.toLowerCase()}.
                        </AvisoFormulario>
                        <div className="acciones-detalle">
                            <Boton to="/perfil">Ver mis reservas</Boton>
                            <Boton to="/productos" variante="secundario">
                                Seguir viendo planes
                            </Boton>
                        </div>
                    </>
                )}

                {!confirmacion && (
                    <ListaCarrito items={items} onCambiarSesiones={cambiarSesiones} onQuitar={quitar} />
                )}
            </section>

            {items.length > 0 && (
                <section className="seccion">
                    <TituloSeccion nivel={3}>Resumen de pago</TituloSeccion>
                    {!estaAutenticado && (
                        <AvisoFormulario variante="info">
                            Para confirmar la reserva debes{' '}
                            <Link to="/login" state={{ desde: '/carrito' }}>
                                iniciar sesión
                            </Link>
                            . Tu carrito se mantiene mientras tanto.
                        </AvisoFormulario>
                    )}
                    <AvisoFormulario variante="danger">{error}</AvisoFormulario>
                    <ResumenPago
                        total={total}
                        cantidadSesiones={cantidadSesiones}
                        onPagar={pagar}
                        onVaciar={vaciar}
                        procesando={procesando}
                    />
                </section>
            )}
        </PlantillaPagina>
    )
}
