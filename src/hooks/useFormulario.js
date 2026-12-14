import { useState } from 'react'

// Maneja los valores, los errores y el envío de un formulario controlado.
//   inicial  -> objeto con los valores iniciales
//   validar  -> función (valores) => { campo: 'mensaje' } (vacío si todo es válido)
export default function useFormulario(inicial, validar) {
    const [valores, setValores] = useState(inicial)
    const [errores, setErrores] = useState({})

    // Actualiza el valor y, si el campo ya tenía error, lo revalida al escribir
    const cambiar = (evento) => {
        const { name, value, type, checked } = evento.target
        const nuevos = { ...valores, [name]: type === 'checkbox' ? checked : value }
        setValores(nuevos)
        if (errores[name] || (name === 'contrasena' && errores.confirmar)) {
            const revalidados = validar(nuevos)
            setErrores((previos) => ({
                ...previos,
                [name]: revalidados[name],
                ...(name === 'contrasena' && previos.confirmar ? { confirmar: revalidados.confirmar } : {}),
            }))
        }
    }

    // Devuelve el manejador del submit; llama a alValidar solo si no hay errores
    const enviar = (alValidar) => (evento) => {
        evento.preventDefault()
        const encontrados = validar(valores)
        setErrores(encontrados)
        const campos = Object.keys(encontrados)
        if (campos.length > 0) {
            // igual que el JS original: deja el foco en el primer campo con error
            evento.currentTarget.querySelector(`[name="${campos[0]}"]`)?.focus()
            return
        }
        alValidar(valores)
    }

    const reiniciar = () => {
        setValores(inicial)
        setErrores({})
    }

    return { valores, errores, cambiar, enviar, reiniciar, setValores }
}
