import { useState } from 'react';

function Producto({ nombre, precio, categoria, disponibilidad}) {
  const [mostrar, setMostrar] = useState(false);

  return (
    <article>
      <h3>{nombre}</h3>

      <p>Precio: ${precio}</p>
      <p>Categoria: {categoria}</p>

      <p>{mostrar && <p>{disponibilidad ? 'Dsiponible' : 'Agotado'}</p>}</p>

      <button onClick={() => setMostrar(!mostrar)}>
      
        {mostrar ? 'Ocultar' : 'Ver'} disponibilidad
      </button>
    </article>
  );
}

export default Producto;