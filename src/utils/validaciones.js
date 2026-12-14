// ============================================================
// Validaciones de formularios.
// Cada función recibe el valor del campo y devuelve el mensaje de
// error (string) o '' cuando el valor es válido.
// Las reglas de la primera entrega (validaReg.js y validaform.js)
// se mantienen; se agregan campos de contexto de la clínica
// (peso, estatura, objetivo, alergias, modalidad/duración del plan).
// ============================================================

const SOLO_LETRAS = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/
const CORREO = /^[\w.+-]+@(gmail|outlook|duocuc)\.(com|cl)$/i
const TELEFONO = /^\+?\d{8,12}$/
const CONTRASENA = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,}$/

export const EDAD_MINIMA = 18

export const MENSAJES = {
    nombre: 'El nombre debe contener solo letras',
    apellido: 'El apellido debe contener solo letras',
    correo: 'El correo debe ser de dominio @gmail, @outlook o @duocuc, junto al .com',
    telefono: 'El telefono debe contener solo numeros, ejemplo: +56912345678',
    edad: 'Debes ser mayor de 18 años para registrarte',
    fechaInvalida: 'Ingresa una fecha de nacimiento válida',
    especialidad: 'Debe seleccionar una especialidad de interes',
    modalidad: 'Debe seleccionar una modalidad de atencion',
    contrasena: 'La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula y un número',
    confirmar: 'Las contraseñas no coinciden',
}

// ---------- Campos de la primera entrega ----------

export function validarNombre(valor) {
    return SOLO_LETRAS.test(valor ?? '') ? '' : MENSAJES.nombre
}

export function validarApellido(valor) {
    return SOLO_LETRAS.test(valor ?? '') ? '' : MENSAJES.apellido
}

export function validarCorreo(valor) {
    return CORREO.test(valor ?? '') ? '' : MENSAJES.correo
}

export function validarTelefono(valor) {
    return TELEFONO.test(valor ?? '') ? '' : MENSAJES.telefono
}

// Calcula la edad exacta considerando día y mes.
// La fecha llega como "AAAA-MM-DD" (input type="date"). Se separa a mano
// para evitar el desfase de zona horaria que produce new Date("AAAA-MM-DD").
export function calcularEdad(fechaIso, hoy = new Date()) {
    const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fechaIso ?? '')
    if (!partes) return null
    const anio = Number(partes[1])
    const mes = Number(partes[2])
    const dia = Number(partes[3])

    let edad = hoy.getFullYear() - anio
    const diferenciaMes = hoy.getMonth() + 1 - mes
    if (diferenciaMes < 0 || (diferenciaMes === 0 && hoy.getDate() < dia)) {
        edad--
    }
    return edad
}

export function validarFechaNacimiento(valor, hoy = new Date()) {
    const edad = calcularEdad(valor, hoy)
    if (edad === null || edad > 120) return MENSAJES.fechaInvalida
    if (edad < EDAD_MINIMA) return MENSAJES.edad
    return ''
}

export function validarEspecialidad(valor) {
    return valor ? '' : MENSAJES.especialidad
}

export function validarModalidad(valor) {
    return valor ? '' : MENSAJES.modalidad
}

export function validarContrasena(valor) {
    return CONTRASENA.test(valor ?? '') ? '' : MENSAJES.contrasena
}

export function validarConfirmacion(contrasena, confirmacion) {
    return contrasena === confirmacion && confirmacion !== '' ? '' : MENSAJES.confirmar
}

// ---------- Campos de contexto de la clínica (registro) ----------

export const PESO_MIN = 30
export const PESO_MAX = 300
export const ESTATURA_MIN = 100
export const ESTATURA_MAX = 250
export const ALERGIAS_MAX = 150

function numeroEnRango(valor, min, max) {
    if (valor === '' || valor === null || valor === undefined) return false
    const numero = Number(valor)
    return Number.isFinite(numero) && numero >= min && numero <= max
}

export function validarPeso(valor) {
    return numeroEnRango(valor, PESO_MIN, PESO_MAX)
        ? ''
        : `El peso debe estar entre ${PESO_MIN} y ${PESO_MAX} kg`
}

export function validarEstatura(valor) {
    return numeroEnRango(valor, ESTATURA_MIN, ESTATURA_MAX)
        ? ''
        : `La estatura debe estar entre ${ESTATURA_MIN} y ${ESTATURA_MAX} cm`
}

export function validarObjetivo(valor) {
    return valor ? '' : 'Debe seleccionar su objetivo nutricional'
}

// Alergias o restricciones alimentarias: opcional, pero con largo máximo
export function validarAlergias(valor) {
    return (valor ?? '').length <= ALERGIAS_MAX
        ? ''
        : `Las alergias o restricciones no pueden superar los ${ALERGIAS_MAX} caracteres`
}

// ---------- Campos de contexto del plan (panel de control) ----------

export const PRECIO_MIN = 1000
export const PRECIO_MAX = 500000
export const DURACION_MIN = 15
export const DURACION_MAX = 120

export function validarNombrePlan(valor) {
    const texto = (valor ?? '').trim()
    return texto.length >= 3 && texto.length <= 60
        ? ''
        : 'El nombre del plan debe tener entre 3 y 60 caracteres'
}

export function validarDescripcionPlan(valor) {
    const texto = (valor ?? '').trim()
    return texto.length >= 10 && texto.length <= 200
        ? ''
        : 'La descripción debe tener entre 10 y 200 caracteres'
}

export function validarPrecioPlan(valor) {
    const numero = Number(valor)
    const valido = valor !== '' && Number.isInteger(numero) && numero >= PRECIO_MIN && numero <= PRECIO_MAX
    return valido
        ? ''
        : `El precio por sesión debe ser un número entero entre $${PRECIO_MIN} y $${PRECIO_MAX}`
}

export function validarCategoriaPlan(valor) {
    return valor ? '' : 'Debe seleccionar la especialidad del plan'
}

export function validarModalidadPlan(valor) {
    return valor ? '' : 'Debe seleccionar la modalidad de atención del plan'
}

export function validarDuracionPlan(valor) {
    return numeroEnRango(valor, DURACION_MIN, DURACION_MAX) && Number.isInteger(Number(valor))
        ? ''
        : `La duración debe ser un número entero de minutos entre ${DURACION_MIN} y ${DURACION_MAX}`
}

export function validarInfoAdicional(valor) {
    return (valor ?? '').length <= 300 ? '' : 'La información adicional no puede superar los 300 caracteres'
}

// ---------- Validación de formularios completos ----------
// Devuelven un objeto { campo: 'mensaje' } solo con los campos inválidos.

function sinVacios(errores) {
    return Object.fromEntries(Object.entries(errores).filter(([, mensaje]) => mensaje !== ''))
}

export function validarLogin({ correo, contrasena }) {
    return sinVacios({
        correo: validarCorreo(correo),
        contrasena: validarContrasena(contrasena),
    })
}

export function validarRegistro(v, hoy = new Date()) {
    return sinVacios({
        nombre: validarNombre(v.nombre),
        apellido: validarApellido(v.apellido),
        correo: validarCorreo(v.correo),
        fono: validarTelefono(v.fono),
        fenac: validarFechaNacimiento(v.fenac, hoy),
        especialidad: validarEspecialidad(v.especialidad),
        modalidad: validarModalidad(v.modalidad),
        peso: validarPeso(v.peso),
        estatura: validarEstatura(v.estatura),
        objetivo: validarObjetivo(v.objetivo),
        alergias: validarAlergias(v.alergias),
        contrasena: validarContrasena(v.contrasena),
        confirmar: validarConfirmacion(v.contrasena, v.confirmar),
    })
}

export function validarPlan(v) {
    return sinVacios({
        nombre: validarNombrePlan(v.nombre),
        descripcion: validarDescripcionPlan(v.descripcion),
        precio: validarPrecioPlan(v.precio),
        categoria: validarCategoriaPlan(v.categoria),
        modalidad: validarModalidadPlan(v.modalidad),
        duracion: validarDuracionPlan(v.duracion),
        infoAdicional: validarInfoAdicional(v.infoAdicional),
    })
}
