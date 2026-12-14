import ChipFiltro from '../atoms/ChipFiltro'

// Fila de botones para filtrar por especialidad y por favoritos
export default function FiltroCategorias({ categorias, seleccionada, onSeleccionar, soloFavoritos, onAlternarFavoritos }) {
    return (
        <div className="filtros-categorias">
            <ChipFiltro activo={seleccionada === 'todas'} onClick={() => onSeleccionar('todas')}>
                Todos
            </ChipFiltro>
            {categorias.map((categoria) => (
                <ChipFiltro
                    key={categoria.valor}
                    activo={seleccionada === categoria.valor}
                    onClick={() => onSeleccionar(categoria.valor)}
                >
                    {categoria.etiqueta}
                </ChipFiltro>
            ))}
            <ChipFiltro activo={soloFavoritos} onClick={onAlternarFavoritos}>
                ♥ Solo favoritos
            </ChipFiltro>
        </div>
    )
}
