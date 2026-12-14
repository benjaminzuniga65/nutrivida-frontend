import { useState } from 'react'
import PlantillaPagina from '../components/templates/PlantillaPagina'
import EncabezadoCatalogo from '../components/organisms/EncabezadoCatalogo'
import FiltrosCatalogo from '../components/organisms/FiltrosCatalogo'
import GrillaPlanes from '../components/organisms/GrillaPlanes'
import AvisoFormulario from '../components/molecules/AvisoFormulario'
import { useFavoritos } from '../context/FavoritosContext'
import { usePlanes } from '../context/PlanesContext'
import useTitulo from '../hooks/useTitulo'
import { filtrarPlanes } from '../utils/filtros'

// Funcionalidad 4: filtrado dinámico del catálogo (texto, especialidad y favoritos).
// Los planes vienen de GET /api/planes (PlanesContext).
export default function Productos() {
    useTitulo('Catálogo de planes — NutriVida')
    const { planes, cargando, error } = usePlanes()
    const { favoritos } = useFavoritos()
    const [filtros, setFiltros] = useState({ texto: '', categoria: 'todas', soloFavoritos: false })

    const visibles = filtrarPlanes(planes, filtros, favoritos)

    return (
        <PlantillaPagina>
            <EncabezadoCatalogo>
                <FiltrosCatalogo
                    filtros={filtros}
                    onCambiar={setFiltros}
                    sugerencias={planes.map((plan) => plan.nombre)}
                />
            </EncabezadoCatalogo>
            <section className="seccion">
                {cargando && <p className="nota-panel">Cargando planes...</p>}
                <AvisoFormulario variante="danger">{error}</AvisoFormulario>
                {!cargando && !error && <GrillaPlanes planes={visibles} />}
            </section>
        </PlantillaPagina>
    )
}
