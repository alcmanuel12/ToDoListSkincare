import { useState } from 'react';

function Formulario({ alAgregar }) {
    const [texto, setTexto] = useState("");
    const [momento, setMomento] = useState("AM");

    const manejarEnvio = (e) => {
        e.preventDefault();
        if (!texto.trim()) return;

    alAgregar({ texto, momento });
    
    setTexto("");
    };

    return (
    <form onSubmit={manejarEnvio} className="form-container">
        <input
            type="text"
            placeholder="Ej: Crema hidratante..."
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
        />
        <select value={momento} onChange={(e) => setMomento(e.target.value)}>
            <option value="AM">Día ☀️</option>
            <option value="PM">Noche 🌙</option>
        </select>
        <button type="submit" className="btn-add">+</button>
    </form>
    );
}

export default Formulario;