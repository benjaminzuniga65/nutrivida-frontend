import Imagen from '../atoms/Imagen'

export default function FotoNosotros({ src, alt }) {
    return (
        <div className="espacio-imagen">
            <Imagen src={src} alt={alt} />
        </div>
    )
}
