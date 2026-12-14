import { useEffect } from 'react'
import { Form } from 'react-bootstrap'
import BotonFormulario from '../atoms/BotonFormulario'
import CampoFormulario from '../molecules/CampoFormulario'
import CampoSelect from '../molecules/CampoSelect'
import { CATEGORIAS, MODALIDADES } from '../../data/planes'
import useFormulario from '../../hooks/useFormulario'
import { formatearPrecio } from '../../utils/formato'
import { DURACIONES_SUGERIDAS } from '../../utils/sugerencias'
import { DURACION_MAX, DURACION_MIN, PRECIO_MAX, PRECIO_MIN, validarPlan } from '../../utils/validaciones'

const VACIO = {
    nombre: '',
    descripcion: '',
    precio: '',
    categoria: '',
    modalidad: '',
    duracion: '45',
    infoAdicional: '',
}

function desdePlan(plan) {
    return {
        nombre: plan.nombre,
        descripcion: plan.descripcion,
        precio: String(plan.precio),
        categoria: plan.categoria,
        modalidad: plan.modalidad,
        duracion: String(plan.duracion),
        infoAdicional: plan.infoAdicional ?? '',
    }
}

// Formulario del panel de control para crear o editar un plan.
//   planEditando -> si viene un plan, el formulario pasa a modo edición
//   onGuardar(datos) -> puede ser async; si devuelve false el formulario conserva los datos
//   onCancelar()
export default function FormularioPlan({ planEditando = null, onGuardar, onCancelar }) {
    const { valores, errores, cambiar, enviar, reiniciar, setValores } = useFormulario(VACIO, validarPlan)

    // Al elegir "Editar" en la tabla se cargan los datos del plan en el formulario
    useEffect(() => {
        setValores(planEditando ? desdePlan(planEditando) : VACIO)
    }, [planEditando, setValores])

    // onGuardar llama a la API: el formulario solo se limpia si el backend aceptó el plan
    const alValidar = async (datos) => {
        const guardado = await onGuardar(datos)
        if (guardado !== false) reiniciar()
    }

    const cancelar = () => {
        reiniciar()
        onCancelar?.()
    }

    // autoComplete="off": el navegador no ofrece datos guardados en este formulario de administración
    return (
        <Form
            id="formulario-plan"
            className="formulario-admin"
            noValidate
            autoComplete="off"
            onSubmit={enviar(alValidar)}
        >
            <CampoFormulario
                id="nombre"
                label="Nombre del plan"
                type="text"
                placeholder="Ej: Plan Nutrición Infantil"
                value={valores.nombre}
                onChange={cambiar}
                error={errores.nombre}
                className="campo-ancho"
                required
            />
            <CampoFormulario
                id="descripcion"
                label="Descripción"
                as="textarea"
                rows={2}
                placeholder="Describe en qué consiste el plan"
                value={valores.descripcion}
                onChange={cambiar}
                error={errores.descripcion}
                className="campo-ancho"
                required
            />
            <CampoFormulario
                id="precio"
                label="Precio por sesión ($)"
                type="number"
                inputMode="numeric"
                placeholder="Ej: 25000"
                ayuda={`Entre ${formatearPrecio(PRECIO_MIN)} y ${formatearPrecio(PRECIO_MAX)}`}
                value={valores.precio}
                onChange={cambiar}
                error={errores.precio}
                required
            />
            <CampoFormulario
                id="duracion"
                label="Duración de la sesión (min)"
                type="number"
                inputMode="numeric"
                sugerencias={DURACIONES_SUGERIDAS}
                ayuda={`Entre ${DURACION_MIN} y ${DURACION_MAX} minutos`}
                value={valores.duracion}
                onChange={cambiar}
                error={errores.duracion}
                required
            />
            <CampoSelect
                id="categoria"
                label="Especialidad"
                opciones={CATEGORIAS}
                value={valores.categoria}
                onChange={cambiar}
                error={errores.categoria}
                required
            />
            <CampoSelect
                id="modalidad"
                label="Modalidad de atención"
                opciones={MODALIDADES}
                value={valores.modalidad}
                onChange={cambiar}
                error={errores.modalidad}
                required
            />
            <CampoFormulario
                id="infoAdicional"
                label="Información adicional (opcional)"
                as="textarea"
                rows={2}
                placeholder="Qué incluye el plan"
                value={valores.infoAdicional}
                onChange={cambiar}
                error={errores.infoAdicional}
                className="campo-ancho"
            />

            <p className="nota-panel campo-ancho">
                Los planes nuevos usan una imagen genérica (la asigna el backend); no se suben archivos.
            </p>

            <div className="acciones-formulario">
                <BotonFormulario>{planEditando ? 'GUARDAR CAMBIOS' : 'AGREGAR PLAN'}</BotonFormulario>
                {planEditando && (
                    <BotonFormulario secundario type="button" onClick={cancelar}>
                        CANCELAR
                    </BotonFormulario>
                )}
            </div>
        </Form>
    )
}
