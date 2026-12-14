import { useState } from 'react'
import { Col, Form, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import BotonFormulario from '../atoms/BotonFormulario'
import AvisoFormulario from '../molecules/AvisoFormulario'
import CampoFormulario from '../molecules/CampoFormulario'
import CampoSelect from '../molecules/CampoSelect'
import GrupoRadio from '../molecules/GrupoRadio'
import { CATEGORIAS, OBJETIVOS } from '../../data/planes'
import { useAuth } from '../../context/AuthContext'
import useFormulario from '../../hooks/useFormulario'
import { sugerirCorreos } from '../../utils/sugerencias'
import { ALERGIAS_MAX, EDAD_MINIMA, validarRegistro } from '../../utils/validaciones'

const MODALIDADES_REGISTRO = [
    { valor: 'presencial', etiqueta: 'Presencial' },
    { valor: 'online', etiqueta: 'Online' },
]

const VALORES_INICIALES = {
    nombre: '',
    apellido: '',
    correo: '',
    fono: '',
    fenac: '',
    especialidad: '',
    modalidad: '',
    peso: '',
    estatura: '',
    objetivo: '',
    alergias: '',
    contrasena: '',
    confirmar: '',
}

// Formulario de registro (antes registro.html + validaReg.js).
// Valida en el navegador y luego crea la cuenta en POST /api/auth/registro (rol USER).
// Además de los campos originales incluye los de contexto de la clínica:
// peso, estatura, objetivo nutricional y alergias / restricciones.
export default function FormularioRegistro() {
    const [aviso, setAviso] = useState({ variante: 'success', texto: '' })
    const [enviando, setEnviando] = useState(false)
    const { registrar } = useAuth()
    const { valores, errores, cambiar, enviar, reiniciar } = useFormulario(VALORES_INICIALES, validarRegistro)

    const alValidar = async (datos) => {
        setEnviando(true)
        const resultado = await registrar(datos)
        setEnviando(false)
        if (!resultado.ok) {
            setAviso({ variante: 'danger', texto: resultado.error })
            return
        }
        setAviso({ variante: 'success', texto: 'Registro realizado correctamente. Ya puedes iniciar sesión.' })
        reiniciar()
    }

    return (
        <Form id="registro" className="formulario-registro" noValidate onSubmit={enviar(alValidar)}>
            <fieldset className="ficha-registro">
                <legend className="titulo-formulario">Registro de usuario</legend>

                <AvisoFormulario variante={aviso.variante}>{aviso.texto}</AvisoFormulario>

                <CampoFormulario
                    id="nombre"
                    label="Nombre"
                    type="text"
                    placeholder="Ingrese su nombre"
                    autoComplete="given-name"
                    value={valores.nombre}
                    onChange={cambiar}
                    error={errores.nombre}
                    required
                />
                <CampoFormulario
                    id="apellido"
                    label="Apellido"
                    type="text"
                    placeholder="Ingrese su apellido"
                    autoComplete="family-name"
                    value={valores.apellido}
                    onChange={cambiar}
                    error={errores.apellido}
                    required
                />
                <CampoFormulario
                    id="correo"
                    label="Correo electronico"
                    type="email"
                    placeholder="usuario@gmail.com"
                    autoComplete="email"
                    sugerencias={sugerirCorreos(valores.correo)}
                    ayuda="Se aceptan correos @gmail, @outlook o @duocuc"
                    value={valores.correo}
                    onChange={cambiar}
                    error={errores.correo}
                    required
                />
                <CampoFormulario
                    id="fono"
                    label="Telefono"
                    type="tel"
                    placeholder="+56912345678"
                    autoComplete="tel"
                    ayuda="Solo números, puede partir con +. Ej: +56912345678"
                    value={valores.fono}
                    onChange={cambiar}
                    error={errores.fono}
                    required
                />
                <CampoFormulario
                    id="fenac"
                    label="Fecha de nacimiento"
                    type="date"
                    autoComplete="bday"
                    ayuda={`Debes tener ${EDAD_MINIMA} años o más`}
                    value={valores.fenac}
                    onChange={cambiar}
                    error={errores.fenac}
                    required
                />
                <CampoSelect
                    id="especialidad"
                    label="Especialidad de interes"
                    opciones={CATEGORIAS}
                    value={valores.especialidad}
                    onChange={cambiar}
                    error={errores.especialidad}
                    required
                />
                <GrupoRadio
                    name="modalidad"
                    label="Modalidad de atencion preferida"
                    opciones={MODALIDADES_REGISTRO}
                    valor={valores.modalidad}
                    onChange={cambiar}
                    error={errores.modalidad}
                />

                {/* Campos de contexto de la clínica */}
                <Row xs={1} sm={2} className="gx-3">
                    <Col>
                        <CampoFormulario
                            id="peso"
                            label="Peso actual (kg)"
                            type="number"
                            inputMode="decimal"
                            step="0.1"
                            placeholder="Ej: 70"
                            autoComplete="off"
                            value={valores.peso}
                            onChange={cambiar}
                            error={errores.peso}
                            required
                        />
                    </Col>
                    <Col>
                        <CampoFormulario
                            id="estatura"
                            label="Estatura (cm)"
                            type="number"
                            inputMode="numeric"
                            placeholder="Ej: 170"
                            autoComplete="off"
                            value={valores.estatura}
                            onChange={cambiar}
                            error={errores.estatura}
                            required
                        />
                    </Col>
                </Row>
                <CampoSelect
                    id="objetivo"
                    label="Objetivo nutricional"
                    opciones={OBJETIVOS}
                    value={valores.objetivo}
                    onChange={cambiar}
                    error={errores.objetivo}
                    required
                />
                <CampoFormulario
                    id="alergias"
                    label="Alergias o restricciones (opcional)"
                    as="textarea"
                    rows={2}
                    placeholder="Ej: intolerancia a la lactosa, alergia a los frutos secos"
                    value={valores.alergias}
                    onChange={cambiar}
                    error={errores.alergias}
                    ayuda={`${valores.alergias.length}/${ALERGIAS_MAX} caracteres`}
                />

                <CampoFormulario
                    id="contrasena"
                    label="Contraseña"
                    type="password"
                    placeholder="Ingrese su contraseña"
                    autoComplete="new-password"
                    value={valores.contrasena}
                    onChange={cambiar}
                    error={errores.contrasena}
                    ayuda="Mínimo 8 caracteres, con una mayúscula, una minúscula y un número"
                    required
                />
                <CampoFormulario
                    id="confirmar"
                    label="Confirmar contraseña"
                    type="password"
                    placeholder="Repita su contraseña"
                    autoComplete="new-password"
                    value={valores.confirmar}
                    onChange={cambiar}
                    error={errores.confirmar}
                    required
                />

                <BotonFormulario disabled={enviando}>{enviando ? 'REGISTRANDO...' : 'REGISTRARSE'}</BotonFormulario>
            </fieldset>

            <p className="enlace-secundario">
                <Link to="/login" className="enlace-formulario">
                    ¿Ya tienes cuenta? Inicia sesión
                </Link>
            </p>
            <p className="enlace-secundario">
                <Link to="/" className="enlace-formulario">
                    Volver a la página principal
                </Link>
            </p>
        </Form>
    )
}
