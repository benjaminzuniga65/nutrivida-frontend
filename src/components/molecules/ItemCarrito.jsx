import BotonMini from '../atoms/BotonMini'
import Imagen from '../atoms/Imagen'
import SelectorSesiones from './SelectorSesiones'
import { formatearPrecio } from '../../utils/formato'

// Una fila del carrito: imagen, nombre, selector de sesiones, subtotal y botón quitar
export default function ItemCarrito({ item, onCambiarSesiones, onQuitar }) {
    return (
        <li className="item-carrito">
            <div className="item-carrito-imagen">
                <Imagen src={item.imagen} alt={item.nombre} />
            </div>
            <div className="item-carrito-info">
                <h3 className="item-carrito-nombre">{item.nombre}</h3>
                <p className="item-carrito-precio">{formatearPrecio(item.precio)} / sesión</p>
            </div>
            <SelectorSesiones
                cantidad={item.sesiones}
                onRestar={() => onCambiarSesiones(item.id, item.sesiones - 1)}
                onSumar={() => onCambiarSesiones(item.id, item.sesiones + 1)}
            />
            <div className="item-carrito-subtotal">{formatearPrecio(item.precio * item.sesiones)}</div>
            <BotonMini peligro onClick={() => onQuitar(item.id)} aria-label={`Quitar ${item.nombre} del carrito`}>
                Quitar
            </BotonMini>
        </li>
    )
}
