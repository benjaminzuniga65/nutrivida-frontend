import { useState } from 'react'
import Boton from '../atoms/Boton'

// Botón que muestra / oculta la información adicional del plan
export default function InfoAdicional({ texto }) {
    const [visible, setVisible] = useState(false)

    return (
        <>
            <Boton onClick={() => setVisible((actual) => !actual)} aria-expanded={visible}>
                {visible ? 'Ocultar información adicional' : 'Ver información adicional'}
            </Boton>
            <div className={`detalle-adicional${visible ? ' visible' : ''}`}>{texto}</div>
        </>
    )
}
