import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import PlantillaPagina from '../components/templates/PlantillaPagina'
import DetallePlan from '../components/organisms/DetallePlan'
import AvisoFormulario from '../components/molecules/AvisoFormulario'
import NotFound from './NotFound'
import { mensajeDeError } from '../api/cliente'
import { obtenerPlan } from '../api/planesApi'
import useTitulo from '../hooks/useTitulo'

// Detalle de un plan: GET /api/planes/{id}
// Si el backend responde 404 (no existe) o 400 (id inválido) se muestra el error 404.
export default function Producto() {
    const { id } = useParams()
    const [plan, setPlan] = useState(null)
    const [estado, setEstado] = useState('cargando') // cargando | listo | no-existe | error
    const [error, setError] = useState('')

    useEffect(() => {
        let vigente = true // evita actualizar el estado si el usuario ya cambió de plan
        setEstado('cargando')
        obtenerPlan(id)
            .then((encontrado) => {
                if (!vigente) return
                setPlan(encontrado)
                setEstado('listo')
            })
            .catch((e) => {
                if (!vigente) return
                const codigo = e.response?.status
                if (codigo === 404 || codigo === 400) {
                    setEstado('no-existe')
                } else {
                    setError(mensajeDeError(e))
                    setEstado('error')
                }
            })
        return () => {
            vigente = false
        }
    }, [id])

    useTitulo(plan && estado === 'listo' ? `${plan.nombre} — NutriVida` : 'Detalle del plan — NutriVida')

    if (estado === 'no-existe') return <NotFound />

    return (
        <PlantillaPagina>
            {estado === 'cargando' && (
                <section className="seccion">
                    <p className="nota-panel">Cargando plan...</p>
                </section>
            )}
            {estado === 'error' && (
                <section className="seccion">
                    <AvisoFormulario variante="danger">{error}</AvisoFormulario>
                </section>
            )}
            {estado === 'listo' && <DetallePlan plan={plan} />}
        </PlantillaPagina>
    )
}
