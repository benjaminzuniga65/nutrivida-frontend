// Sugerencias para los campos de los formularios (se muestran con <datalist>).

// Dominios que acepta la validación de correo (regla CORREO en validaciones.js)
export const DOMINIOS_CORREO = ['gmail.com', 'outlook.com', 'duocuc.cl']

// Duraciones típicas de una sesión, en minutos (formulario de planes del panel)
export const DURACIONES_SUGERIDAS = [30, 45, 60, 90]

// A partir de lo que se lleva escrito, propone el correo completo con cada dominio aceptado.
//   'benja'       -> ['benja@gmail.com', 'benja@outlook.com', 'benja@duocuc.cl']
//   'benja@ou'    -> ['benja@outlook.com']
//   ''            -> []
export function sugerirCorreos(valor) {
    const texto = (valor ?? '').trim()
    const [usuario, dominio = '', ...resto] = texto.split('@')
    if (!usuario || resto.length > 0) return []

    return DOMINIOS_CORREO.filter((opcion) => opcion.startsWith(dominio.toLowerCase()))
        .map((opcion) => `${usuario}@${opcion}`)
        .filter((sugerencia) => sugerencia !== texto)
}
