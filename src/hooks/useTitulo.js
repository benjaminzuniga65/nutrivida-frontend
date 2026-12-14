import { useEffect } from 'react'

// Cambia el título de la pestaña del navegador (antes cada HTML tenía su <title>)
export default function useTitulo(titulo) {
    useEffect(() => {
        document.title = titulo
    }, [titulo])
}
