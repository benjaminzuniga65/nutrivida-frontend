// <datalist> con las opciones que el navegador sugiere mientras el usuario escribe.
// Se conecta a un campo con el atributo list={id}.
export default function ListaSugerencias({ id, opciones = [] }) {
    const unicas = [...new Set(opciones.map(String))]

    return (
        <datalist id={id}>
            {unicas.map((opcion) => (
                <option key={opcion} value={opcion} />
            ))}
        </datalist>
    )
}
