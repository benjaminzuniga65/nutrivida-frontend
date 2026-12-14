import { IMAGEN_GENERICA } from '../../data/planes'

// Imagen con respaldo: si el archivo no existe muestra la imagen genérica
export default function Imagen({ src, alt, ...resto }) {
    const alFallar = (evento) => {
        evento.currentTarget.onerror = null
        evento.currentTarget.src = IMAGEN_GENERICA
    }
    return <img src={src} alt={alt} onError={alFallar} {...resto} />
}
