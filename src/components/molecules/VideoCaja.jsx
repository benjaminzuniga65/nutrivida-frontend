import { useState } from 'react'

// Video embebido con controles nativos de HTML5.
// Si el archivo no carga (no está en public/videos o el formato no es compatible)
// se muestra un aviso en vez de un recuadro negro vacío.
export default function VideoCaja({ src, titulo }) {
    const [fallo, setFallo] = useState(false)

    if (fallo) {
        return (
            <p className="video-no-disponible" role="status">
                El video &quot;{titulo}&quot; no está disponible en este momento.
            </p>
        )
    }

    return (
        <div className="video-caja">
            <video
                src={src}
                title={titulo}
                controls
                preload="metadata"
                className="mi-video"
                onError={() => setFallo(true)}
            >
                Tu navegador no puede reproducir este video.
            </video>
        </div>
    )
}
