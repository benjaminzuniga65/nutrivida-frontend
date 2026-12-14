import { Form, Table } from 'react-bootstrap'
import BotonMini from '../atoms/BotonMini'
import { ESTADOS_RESERVA, MEDIOS_PAGO, etiquetaDe } from '../../data/planes'
import { formatearFechaHora, formatearPrecio } from '../../utils/formato'

// Tabla de reservas.
//   modoAdmin = false -> "Mis reservas" del paciente (solo lectura)
//   modoAdmin = true  -> panel del ADMIN: muestra el paciente y permite cambiar estado o eliminar
export default function TablaReservas({ reservas, modoAdmin = false, onCambiarEstado, onEliminar }) {
    if (reservas.length === 0) {
        return <p className="sin-resultados">Todavía no hay reservas.</p>
    }

    return (
        <Table responsive striped className="tabla-planes tabla-reservas">
            <thead>
                <tr>
                    <th>N°</th>
                    <th>Fecha</th>
                    {modoAdmin && <th>Paciente</th>}
                    <th>Planes</th>
                    <th>Medio de pago</th>
                    <th>Total</th>
                    <th>Estado</th>
                    {modoAdmin && <th>Acciones</th>}
                </tr>
            </thead>
            <tbody>
                {reservas.map((reserva) => (
                    <tr key={reserva.id}>
                        <td>{reserva.id}</td>
                        <td>{formatearFechaHora(reserva.fecha)}</td>
                        {modoAdmin && (
                            <td>
                                {reserva.nombreUsuario}
                                <br />
                                <small>{reserva.correoUsuario}</small>
                            </td>
                        )}
                        <td>
                            <ul className="lista-detalle-reserva">
                                {reserva.detalles.map((detalle, indice) => (
                                    <li key={`${reserva.id}-${indice}`}>
                                        {detalle.nombrePlan} × {detalle.sesiones}
                                    </li>
                                ))}
                            </ul>
                        </td>
                        <td>{etiquetaDe(MEDIOS_PAGO, reserva.medioPago)}</td>
                        <td>{formatearPrecio(reserva.total)}</td>
                        <td>
                            {modoAdmin ? (
                                <Form.Select
                                    size="sm"
                                    className="select-mini"
                                    value={reserva.estado}
                                    aria-label={`Estado de la reserva ${reserva.id}`}
                                    onChange={(evento) => onCambiarEstado(reserva, evento.target.value)}
                                >
                                    {ESTADOS_RESERVA.map((estado) => (
                                        <option key={estado.valor} value={estado.valor}>
                                            {estado.etiqueta}
                                        </option>
                                    ))}
                                </Form.Select>
                            ) : (
                                <span className={`estado-reserva ${reserva.estado.toLowerCase()}`}>
                                    {etiquetaDe(ESTADOS_RESERVA, reserva.estado)}
                                </span>
                            )}
                        </td>
                        {modoAdmin && (
                            <td>
                                <BotonMini
                                    peligro
                                    onClick={() => onEliminar(reserva)}
                                    aria-label={`Eliminar reserva ${reserva.id}`}
                                >
                                    Eliminar
                                </BotonMini>
                            </td>
                        )}
                    </tr>
                ))}
            </tbody>
        </Table>
    )
}
