function ItemRutina({ item, alCompletar, alEliminar }) {
    return (
        <li className="item-row">
        <div 
            className={`item-info ${item.completado ? 'completed' : ''}`}
            onClick={() => alCompletar(item.id)}
        >
        <span className={`badge ${item.momento === 'AM' ? 'badge-am' : 'badge-pm'}`}>
            {item.momento}
        </span>
        <span>{item.texto}</span>
        </div>

        <button 
            className="btn-delete" 
            onClick={() => alEliminar(item.id)}
        >
        ✕
        </button>
    </li>
    );
}

export default ItemRutina;