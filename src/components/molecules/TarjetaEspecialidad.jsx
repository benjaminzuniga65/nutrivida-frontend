import Imagen from '../atoms/Imagen'

export default function TarjetaEspecialidad({ titulo, texto, imagen, alt }) {
    return (
        <div className="tarjeta">
            <div className="espacio-imagen2">
                <Imagen src={imagen} alt={alt} />
            </div>
            <h3 className="titulo-tarjeta">{titulo}</h3>
            <p className="texto-tarjeta">{texto}</p>
        </div>
    )
}
