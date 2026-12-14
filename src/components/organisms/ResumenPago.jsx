import { Form } from 'react-bootstrap'
import Boton from '../atoms/Boton'
import CampoSelect from '../molecules/CampoSelect'
import TotalCaja from '../molecules/TotalCaja'
import useFormulario from '../../hooks/useFormulario'
import { MEDIOS_PAGO } from '../../data/planes'

function validarPago({ medioPago }) {
    return medioPago ? {} : { medioPago: 'Debe seleccionar un medio de pago' }
}

// Resumen del carrito con el total y el formulario de pago.
//   procesando -> true mientras se envía la reserva al backend (desactiva el botón)
export default function ResumenPago({ total, cantidadSesiones, onPagar, onVaciar, procesando = false }) {
    const { valores, errores, cambiar, enviar } = useFormulario({ medioPago: '' }, validarPago)

    return (
        <div className="resumen-pago">
            <TotalCaja etiqueta={`Total a pagar (${cantidadSesiones} sesión/es)`} total={total} />
            <Form noValidate onSubmit={enviar(({ medioPago }) => onPagar(medioPago))}>
                <CampoSelect
                    id="medioPago"
                    label="Medio de pago"
                    opciones={MEDIOS_PAGO}
                    value={valores.medioPago}
                    onChange={cambiar}
                    error={errores.medioPago}
                    required
                />
                <button type="submit" className="boton" disabled={procesando}>
                    {procesando ? 'Procesando...' : 'Confirmar reserva y pagar'}
                </button>
                <Boton variante="secundario" onClick={onVaciar}>
                    Vaciar carrito
                </Boton>
            </Form>
        </div>
    )
}

export { MEDIOS_PAGO }
