import BotonMini from '../atoms/BotonMini'
import Imagen from '../atoms/Imagen'
import { CATEGORIAS, MODALIDADES, etiquetaDe } from '../../data/planes'
import { formatearPrecio } from '../../utils/formato'

// Fila de la tabla del panel de control
export default function FilaPlanAdmin({ plan, onEditar, onEliminar }) {
    return (
        <tr>
            <td>
                <Imagen src={plan.imagen} alt={plan.nombre} />
            </td>
            <td>{plan.nombre}</td>
            <td>{etiquetaDe(CATEGORIAS, plan.categoria)}</td>
            <td>{etiquetaDe(MODALIDADES, plan.modalidad)}</td>
            <td>{plan.duracion} min</td>
            <td>{formatearPrecio(plan.precio)}</td>
            <td>
                <div className="acciones-fila">
                    <BotonMini onClick={() => onEditar(plan)} aria-label={`Editar ${plan.nombre}`}>
                        Editar
                    </BotonMini>
                    <BotonMini peligro onClick={() => onEliminar(plan)} aria-label={`Eliminar ${plan.nombre}`}>
                        Eliminar
                    </BotonMini>
                </div>
            </td>
        </tr>
    )
}
