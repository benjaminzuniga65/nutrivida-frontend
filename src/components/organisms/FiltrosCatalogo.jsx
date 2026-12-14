import BuscadorPlanes from '../molecules/BuscadorPlanes'
import FiltroCategorias from '../molecules/FiltroCategorias'
import { CATEGORIAS } from '../../data/planes'

// Barra con el buscador y los filtros del catálogo. El estado vive en la página.
// sugerencias: nombres de los planes para el autocompletado del buscador.
export default function FiltrosCatalogo({ filtros, onCambiar, sugerencias = [] }) {
    return (
        <div className="barra-filtros">
            <BuscadorPlanes
                valor={filtros.texto}
                onChange={(texto) => onCambiar({ ...filtros, texto })}
                sugerencias={sugerencias}
            />
            <FiltroCategorias
                categorias={CATEGORIAS}
                seleccionada={filtros.categoria}
                onSeleccionar={(categoria) => onCambiar({ ...filtros, categoria })}
                soloFavoritos={filtros.soloFavoritos}
                onAlternarFavoritos={() => onCambiar({ ...filtros, soloFavoritos: !filtros.soloFavoritos })}
            />
        </div>
    )
}
