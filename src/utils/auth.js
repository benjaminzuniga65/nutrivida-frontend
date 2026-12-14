// ============================================================
// Sesión del usuario en el navegador.
//
// Desde la tercera entrega el login lo valida Spring Boot: el backend
// responde { accessToken, refreshToken, usuario } y aquí solo se guarda
// esa respuesta en localStorage, para que la sesión siga activa al
// recargar la página. La contraseña NUNCA se guarda en el navegador.
//
//  accessToken  -> JWT corto (15 min) que se envía en cada petición
//  refreshToken -> sirve para pedir un accessToken nuevo cuando vence
//  usuario      -> datos públicos del usuario (nombre, correo, rol...)
// ============================================================

export const CLAVE_SESION = 'nutrivida_sesion'

export const ROLES = {
    USER: 'USER',
    ADMIN: 'ADMIN',
}

function leerJSON(clave) {
    try {
        const texto = localStorage.getItem(clave)
        return texto ? JSON.parse(texto) : null
    } catch {
        return null
    }
}

// Guarda solo lo necesario (no guarda campos extra que pudieran venir)
export function guardarSesion({ accessToken, refreshToken, usuario }) {
    localStorage.setItem(CLAVE_SESION, JSON.stringify({ accessToken, refreshToken, usuario }))
}

// Devuelve la sesión guardada o null si no hay o está incompleta / corrupta
export function obtenerSesion() {
    const sesion = leerJSON(CLAVE_SESION)
    if (!sesion?.accessToken || !sesion?.refreshToken || !sesion?.usuario) return null
    return sesion
}

// Reemplaza los datos del usuario manteniendo los tokens (p. ej. si cambió su rol)
export function actualizarUsuarioSesion(usuario) {
    const sesion = obtenerSesion()
    if (sesion) guardarSesion({ ...sesion, usuario })
}

export function cerrarSesion() {
    localStorage.removeItem(CLAVE_SESION)
}

export function estaAutenticado() {
    return obtenerSesion() !== null
}

export function tieneRol(usuario, rol) {
    return usuario?.rol === rol
}

// Lee el payload de un JWT (la parte del medio) sin verificar la firma.
// Solo sirve para MOSTRAR datos o saber si ya venció: quien realmente valida
// la firma es el backend, el frontend no puede (no conoce la clave secreta).
export function leerPayloadToken(token) {
    try {
        const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
        const bytes = Uint8Array.from(atob(base64), (caracter) => caracter.charCodeAt(0))
        return JSON.parse(new TextDecoder().decode(bytes))
    } catch {
        return null
    }
}

// true si el token no se puede leer o su fecha "exp" ya pasó
export function tokenExpirado(token, ahora = Date.now()) {
    const payload = leerPayloadToken(token)
    if (!payload?.exp) return true
    return payload.exp * 1000 <= ahora
}

// Convierte los valores del formulario de registro (todo texto) al JSON que espera la API
export function aPayloadRegistro(datos) {
    return {
        nombre: datos.nombre.trim(),
        apellido: datos.apellido.trim(),
        correo: datos.correo.trim().toLowerCase(),
        fono: datos.fono.trim(),
        fenac: datos.fenac,
        especialidad: datos.especialidad,
        modalidad: datos.modalidad,
        peso: Number(datos.peso),
        estatura: Number(datos.estatura),
        objetivo: datos.objetivo,
        alergias: (datos.alergias ?? '').trim(),
        contrasena: datos.contrasena,
    }
}
