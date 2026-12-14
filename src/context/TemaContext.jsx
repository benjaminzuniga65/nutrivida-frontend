import { createContext, useContext, useEffect, useState } from 'react'

const TemaContext = createContext(null)

const CLAVE_TEMA = 'nutrivida_tema'

function temaInicial() {
    try {
        return localStorage.getItem(CLAVE_TEMA) === 'oscuro' ? 'oscuro' : 'claro'
    } catch {
        return 'claro'
    }
}

// Funcionalidad 1: alternancia de tema claro / oscuro
export function TemaProvider({ children }) {
    const [tema, setTema] = useState(temaInicial)

    useEffect(() => {
        document.documentElement.dataset.tema = tema
        document.documentElement.dataset.bsTheme = tema === 'oscuro' ? 'dark' : 'light'
        try {
            localStorage.setItem(CLAVE_TEMA, tema)
        } catch {
            /* sin localStorage: el tema solo dura mientras la página está abierta */
        }
    }, [tema])

    const alternarTema = () => setTema((actual) => (actual === 'claro' ? 'oscuro' : 'claro'))

    return <TemaContext.Provider value={{ tema, alternarTema }}>{children}</TemaContext.Provider>
}

export function useTema() {
    const contexto = useContext(TemaContext)
    if (!contexto) throw new Error('useTema debe usarse dentro de <TemaProvider>')
    return contexto
}
