import '@testing-library/jest-dom/vitest'
import { afterEach, beforeEach } from 'vitest'
import { cleanup } from '@testing-library/react'

// Desde Node 25, Node trae su propio localStorage (experimental). En las pruebas tapa
// al de jsdom y no funciona sin la opción --localstorage-file, así que localStorage.clear()
// falla y con eso fallan TODAS las pruebas. Si pasa eso, se usa un localStorage en memoria
// con la misma API. Con Node 18-24 se sigue usando el de jsdom, sin cambios.
function crearLocalStorageEnMemoria() {
    const datos = new Map()
    return {
        getItem: (clave) => (datos.has(String(clave)) ? datos.get(String(clave)) : null),
        setItem: (clave, valor) => {
            datos.set(String(clave), String(valor))
        },
        removeItem: (clave) => {
            datos.delete(String(clave))
        },
        clear: () => {
            datos.clear()
        },
        key: (indice) => [...datos.keys()][indice] ?? null,
        get length() {
            return datos.size
        },
    }
}

function localStorageFunciona() {
    try {
        return typeof globalThis.localStorage?.clear === 'function'
    } catch {
        return false
    }
}

if (!localStorageFunciona()) {
    Object.defineProperty(globalThis, 'localStorage', {
        value: crearLocalStorageEnMemoria(),
        configurable: true,
        writable: true,
    })
}

beforeEach(() => {
    localStorage.clear()
})

afterEach(() => {
    cleanup()
})
