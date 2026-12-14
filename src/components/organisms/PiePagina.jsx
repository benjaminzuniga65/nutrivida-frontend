import { CONTACTO } from '../../data/inicio'

export default function PiePagina({ separado = true }) {
    return (
        <footer id="pie" className={`pie${separado ? ' pie--separado' : ''}`}>
            <p className="pie-marca">NutriVida</p>
            <p className="pie-texto">{CONTACTO.ciudad}</p>
            <p className="pie-texto">{CONTACTO.datos}</p>
            <p className="pie-texto pie-copyright">{CONTACTO.copyright}</p>
        </footer>
    )
}
