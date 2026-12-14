import { formatearPrecio } from '../../utils/formato'

// Precio por sesión con el formato chileno ($25.000 / sesión)
export default function Precio({ valor, className = 'producto-precio' }) {
    return <p className={className}>{formatearPrecio(valor)} / sesión</p>
}
