import { createContext, useContext, useState } from 'react'

const FavoritosContext = createContext(null)

// Funcionalidad 3: agregar / quitar planes de favoritos
export function FavoritosProvider({ children }) {
    const [favoritos, setFavoritos] = useState([])

    const alternarFavorito = (id) =>
        setFavoritos((actual) => (actual.includes(id) ? actual.filter((f) => f !== id) : [...actual, id]))

    const esFavorito = (id) => favoritos.includes(id)

    return (
        <FavoritosContext.Provider value={{ favoritos, alternarFavorito, esFavorito }}>
            {children}
        </FavoritosContext.Provider>
    )
}

export function useFavoritos() {
    const contexto = useContext(FavoritosContext)
    if (!contexto) throw new Error('useFavoritos debe usarse dentro de <FavoritosProvider>')
    return contexto
}
