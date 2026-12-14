import { formatearPrecio } from '../../utils/formato'

export default function TotalCaja({ etiqueta = 'Total estimado', total }) {
    return (
        <div className="total-caja">
            {etiqueta}: <strong data-testid="total-precio">{formatearPrecio(total)}</strong>
        </div>
    )
}
