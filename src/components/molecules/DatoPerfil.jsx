// Un dato del perfil: etiqueta (dt) y valor (dd)
export default function DatoPerfil({ etiqueta, valor }) {
    return (
        <div className="perfil-dato">
            <dt>{etiqueta}</dt>
            <dd>{valor || '—'}</dd>
        </div>
    )
}
