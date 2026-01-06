import { useState, useEffect } from 'react';
import './styles/App.css';
import Formulario from './components/Formulario';
import ItemRutina from './components/ItemRutina';

function App() {
  const [pasos, setPasos] = useState(() => {
    const guardado = localStorage.getItem('rutinaSkincare');
    return guardado ? JSON.parse(guardado) : [];
  });

  useEffect(() => {
    localStorage.setItem('rutinaSkincare', JSON.stringify(pasos));
  }, [pasos]);

  const agregarPaso = ({ texto, momento }) => {
    const nuevoPaso = {
      id: Date.now(),
      texto: texto,
      momento: momento,
      completado: false
    };
    setPasos([...pasos, nuevoPaso]);
  };

  const eliminarPaso = (id) => {
    setPasos(pasos.filter(paso => paso.id !== id));
  };

  const toggleCompletar = (id) => {
    setPasos(pasos.map(paso => 
      paso.id === id ? { ...paso, completado: !paso.completado } : paso
    ));
  };

  return (
    <div className="container">
      <div className="card">
        <h1>✨ Mi Skincare ✨</h1>
        
        <Formulario alAgregar={agregarPaso} />

        <ul>
          {pasos.length === 0 && (
            <p style={{textAlign: 'center', color: '#999'}}>
              Tu lista está vacía. ¡Empieza tu rutina!
            </p>
          )}

          {pasos.map(paso => (
            <ItemRutina 
              key={paso.id} 
              item={paso} 
              alCompletar={toggleCompletar}
              alEliminar={eliminarPaso}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;