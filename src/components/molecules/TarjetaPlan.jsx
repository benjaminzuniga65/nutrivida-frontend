import Boton from '../atoms/Boton'
import BotonFavorito from '../atoms/BotonFavorito'
import EtiquetaCategoria from '../atoms/EtiquetaCategoria'
import Imagen from '../atoms/Imagen'
import Precio from '../atoms/Precio'
import { CATEGORIAS, etiquetaDe } from '../../data/planes'

// Tarjeta de un plan en el catálogo (antes <article class="producto-tarjeta">)
export default function TarjetaPlan({ plan, esFavorito, onAlternarFavorito }) {
    return (
        <article className="producto-tarjeta">
            <div className="producto-imagen">
                <Imagen src={plan.imagen} alt={plan.nombre} />
                <BotonFavorito
                    activo={esFavorito}
                    onClick={() => onAlternarFavorito(plan.id)}
                    nombre={plan.nombre}
                />
            </div>
            <div className="producto-info">
                <EtiquetaCategoria>{etiquetaDe(CATEGORIAS, plan.categoria)}</EtiquetaCategoria>
                <h3 className="producto-nombre">{plan.nombre}</h3>
                <p className="producto-descripcion">{plan.descripcion}</p>
                <Precio valor={plan.precio} />
                <Boton to={`/producto/${plan.id}`}>Ver detalle</Boton>
            </div>
        </article>
    )
}
