import Boton from '../atoms/Boton'
import ItemCarrito from '../molecules/ItemCarrito'

export default function ListaCarrito({ items, onCambiarSesiones, onQuitar }) {
    if (items.length === 0) {
        return (
            <div className="carrito-vacio">
                <p>Tu carrito está vacío.</p>
                <Boton to="/productos">Ver catálogo de planes</Boton>
            </div>
        )
    }

    return (
        <ul className="carrito-lista">
            {items.map((item) => (
                <ItemCarrito key={item.id} item={item} onCambiarSesiones={onCambiarSesiones} onQuitar={onQuitar} />
            ))}
        </ul>
    )
}
