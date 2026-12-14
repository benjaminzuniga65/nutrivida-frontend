import { Table } from 'react-bootstrap'
import BotonMini from '../atoms/BotonMini'
import { ROLES } from '../../utils/auth'

// Tabla de usuarios del panel (solo ADMIN): permite cambiar el rol y eliminar.
// El administrador conectado no puede quitarse el rol ni eliminarse
// (el backend también lo impide; aquí solo se ocultan los botones).
export default function TablaUsuarios({ usuarios, correoActual, onCambiarRol, onEliminar }) {
    return (
        <Table responsive striped className="tabla-planes tabla-usuarios">
            <thead>
                <tr>
                    <th>Nombre</th>
                    <th>Correo</th>
                    <th>Teléfono</th>
                    <th>Rol</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
                {usuarios.map((usuario) => {
                    const esYo = usuario.correo === correoActual
                    const nuevoRol = usuario.rol === ROLES.ADMIN ? ROLES.USER : ROLES.ADMIN
                    return (
                        <tr key={usuario.id}>
                            <td>
                                {usuario.nombre} {usuario.apellido}
                            </td>
                            <td>{usuario.correo}</td>
                            <td>{usuario.fono}</td>
                            <td>
                                <span className="insignia-rol">{usuario.rol}</span>
                            </td>
                            <td>
                                {esYo ? (
                                    <small>(tu cuenta)</small>
                                ) : (
                                    <div className="acciones-fila">
                                        <BotonMini
                                            onClick={() => onCambiarRol(usuario, nuevoRol)}
                                            aria-label={`Cambiar a ${nuevoRol} a ${usuario.correo}`}
                                        >
                                            Hacer {nuevoRol}
                                        </BotonMini>
                                        <BotonMini
                                            peligro
                                            onClick={() => onEliminar(usuario)}
                                            aria-label={`Eliminar a ${usuario.correo}`}
                                        >
                                            Eliminar
                                        </BotonMini>
                                    </div>
                                )}
                            </td>
                        </tr>
                    )
                })}
            </tbody>
        </Table>
    )
}
