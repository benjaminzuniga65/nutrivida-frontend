import { useEffect, useState } from 'react'
import PlantillaPagina from '../components/templates/PlantillaPagina'
import DatosPerfil from '../components/organisms/DatosPerfil'
import TablaReservas from '../components/organisms/TablaReservas'
import AvisoFormulario from '../components/molecules/AvisoFormulario'
import TituloSeccion from '../components/atoms/TituloSeccion'
import { mensajeDeError } from '../api/cliente'
import { listarMisReservas } from '../api/reservasApi'
import { useAuth } from '../context/AuthContext'
import useTitulo from '../hooks/useTitulo'

// Mi perfil (USER o ADMIN): datos del usuario + sus reservas (GET /api/reservas/mias).
// El backend solo devuelve las reservas del dueño del token.
export default function Perfil() {
    useTitulo('Mi perfil — NutriVida')
    const { usuario } = useAuth()
    const [reservas, setReservas] = useState([])
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        listarMisReservas()
            .then(setReservas)
            .catch((e) => setError(mensajeDeError(e, 'No se pudieron cargar tus reservas')))
            .finally(() => setCargando(false))
    }, [])

    return (
        <PlantillaPagina>
            <DatosPerfil usuario={usuario} />

            <section className="seccion" id="mis-reservas">
                <TituloSeccion nivel={3}>Mis reservas</TituloSeccion>
                {cargando && <p className="nota-panel">Cargando reservas...</p>}
                <AvisoFormulario variante="danger">{error}</AvisoFormulario>
                {!cargando && !error && <TablaReservas reservas={reservas} />}
            </section>
        </PlantillaPagina>
    )
}
