import { useEffect, useState } from 'react'
import PlantillaPagina from '../components/templates/PlantillaPagina'
import FormularioPlan from '../components/organisms/FormularioPlan'
import TablaPlanes from '../components/organisms/TablaPlanes'
import TablaReservas from '../components/organisms/TablaReservas'
import TablaUsuarios from '../components/organisms/TablaUsuarios'
import AvisoFormulario from '../components/molecules/AvisoFormulario'
import TituloSeccion from '../components/atoms/TituloSeccion'
import TextoSeccion from '../components/atoms/TextoSeccion'
import { mensajeDeError } from '../api/cliente'
import { cambiarEstadoReserva, eliminarReserva, listarReservas } from '../api/reservasApi'
import { cambiarRolUsuario, eliminarUsuario, listarUsuarios } from '../api/usuariosApi'
import { useAuth } from '../context/AuthContext'
import { usePlanes } from '../context/PlanesContext'
import useTitulo from '../hooks/useTitulo'

const SIN_AVISO = { variante: 'success', texto: '' }

// Panel de control (solo ADMIN). Cada acción llama a la API y lo que se ve
// es lo que quedó guardado en MySQL:
//   Planes   -> POST / PUT / DELETE /api/planes
//   Reservas -> GET /api/reservas, PUT /api/reservas/{id}/estado, DELETE /api/reservas/{id}
//   Usuarios -> GET /api/usuarios, PUT /api/usuarios/{id}/rol, DELETE /api/usuarios/{id}
export default function Admin() {
    useTitulo('Panel de control — NutriVida')
    const { usuario } = useAuth()
    const { planes, cargando, error: errorPlanes, crear, actualizar, eliminar } = usePlanes()
    const [editando, setEditando] = useState(null)
    const [reservas, setReservas] = useState([])
    const [usuarios, setUsuarios] = useState([])
    const [avisoPlanes, setAvisoPlanes] = useState(SIN_AVISO)
    const [avisoReservas, setAvisoReservas] = useState(SIN_AVISO)
    const [avisoUsuarios, setAvisoUsuarios] = useState(SIN_AVISO)

    const exito = (texto) => ({ variante: 'success', texto })
    const fallo = (error) => ({ variante: 'danger', texto: mensajeDeError(error) })

    // Al entrar al panel se cargan reservas y usuarios desde el backend
    useEffect(() => {
        listarReservas()
            .then(setReservas)
            .catch((error) => setAvisoReservas(fallo(error)))
        listarUsuarios()
            .then(setUsuarios)
            .catch((error) => setAvisoUsuarios(fallo(error)))
    }, [])

    // ---------- Planes ----------
    // Devuelve true si se guardó (el formulario solo se limpia en ese caso)
    const guardarPlan = async (datos) => {
        try {
            if (editando) {
                await actualizar(editando.id, datos)
                setAvisoPlanes(exito(`Plan "${datos.nombre}" actualizado correctamente.`))
                setEditando(null)
            } else {
                const nuevo = await crear(datos)
                setAvisoPlanes(exito(`Plan "${nuevo.nombre}" agregado al catálogo (id ${nuevo.id}).`))
            }
            return true
        } catch (error) {
            setAvisoPlanes(fallo(error))
            return false
        }
    }

    const quitarPlan = async (plan) => {
        try {
            await eliminar(plan.id)
            if (editando?.id === plan.id) setEditando(null)
            setAvisoPlanes(exito(`Plan "${plan.nombre}" eliminado del catálogo.`))
        } catch (error) {
            setAvisoPlanes(fallo(error))
        }
    }

    // ---------- Reservas ----------
    const cambiarEstado = async (reserva, estado) => {
        try {
            const actualizada = await cambiarEstadoReserva(reserva.id, estado)
            setReservas((actual) => actual.map((r) => (r.id === reserva.id ? actualizada : r)))
            setAvisoReservas(exito(`Reserva N° ${reserva.id} marcada como ${estado.toLowerCase()}.`))
        } catch (error) {
            setAvisoReservas(fallo(error))
        }
    }

    const quitarReserva = async (reserva) => {
        if (!window.confirm(`¿Eliminar la reserva N° ${reserva.id}?`)) return
        try {
            await eliminarReserva(reserva.id)
            setReservas((actual) => actual.filter((r) => r.id !== reserva.id))
            setAvisoReservas(exito(`Reserva N° ${reserva.id} eliminada.`))
        } catch (error) {
            setAvisoReservas(fallo(error))
        }
    }

    // ---------- Usuarios ----------
    const cambiarRol = async (persona, rol) => {
        try {
            const actualizado = await cambiarRolUsuario(persona.id, rol)
            setUsuarios((actual) => actual.map((u) => (u.id === persona.id ? actualizado : u)))
            setAvisoUsuarios(exito(`${persona.correo} ahora tiene el rol ${rol}.`))
        } catch (error) {
            setAvisoUsuarios(fallo(error))
        }
    }

    const quitarUsuario = async (persona) => {
        if (!window.confirm(`¿Eliminar a ${persona.correo}? También se borrarán sus reservas.`)) return
        try {
            await eliminarUsuario(persona.id)
            setUsuarios((actual) => actual.filter((u) => u.id !== persona.id))
            setReservas((actual) => actual.filter((r) => r.correoUsuario !== persona.correo))
            setAvisoUsuarios(exito(`Usuario ${persona.correo} eliminado.`))
        } catch (error) {
            setAvisoUsuarios(fallo(error))
        }
    }

    return (
        <PlantillaPagina>
            <section className="seccion encabezado-pagina">
                <TituloSeccion>Panel de control</TituloSeccion>
                <TextoSeccion>
                    Hola, {usuario?.nombre}. Desde aquí administras el catálogo, las reservas y los usuarios.
                    Todos los cambios se guardan en la base de datos MySQL a través de la API.
                </TextoSeccion>
            </section>

            <section className="seccion">
                <TituloSeccion nivel={3}>{editando ? `Editando: ${editando.nombre}` : 'Agregar un nuevo plan'}</TituloSeccion>
                <FormularioPlan planEditando={editando} onGuardar={guardarPlan} onCancelar={() => setEditando(null)} />
                <AvisoFormulario variante={avisoPlanes.variante}>{avisoPlanes.texto}</AvisoFormulario>
            </section>

            <section className="seccion">
                <TituloSeccion nivel={3}>Planes del catálogo ({planes.length})</TituloSeccion>
                {cargando && <p className="nota-panel">Cargando planes...</p>}
                <AvisoFormulario variante="danger">{errorPlanes}</AvisoFormulario>
                <TablaPlanes planes={planes} onEditar={setEditando} onEliminar={quitarPlan} />
            </section>

            <section className="seccion">
                <TituloSeccion nivel={3}>Reservas de pacientes ({reservas.length})</TituloSeccion>
                <AvisoFormulario variante={avisoReservas.variante}>{avisoReservas.texto}</AvisoFormulario>
                <TablaReservas
                    reservas={reservas}
                    modoAdmin
                    onCambiarEstado={cambiarEstado}
                    onEliminar={quitarReserva}
                />
            </section>

            <section className="seccion">
                <TituloSeccion nivel={3}>Usuarios ({usuarios.length})</TituloSeccion>
                <AvisoFormulario variante={avisoUsuarios.variante}>{avisoUsuarios.texto}</AvisoFormulario>
                <TablaUsuarios
                    usuarios={usuarios}
                    correoActual={usuario?.correo}
                    onCambiarRol={cambiarRol}
                    onEliminar={quitarUsuario}
                />
            </section>
        </PlantillaPagina>
    )
}
