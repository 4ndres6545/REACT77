function TarjetaProductos({ nombre, precio, categoria, imagen }) {

    return (

        <article style={{ border: '2px solid purple', borderRadius: '10px', padding: '10px', width: '200px' }}>

            <h2>{nombre}</h2>

            <img src={imagen} alt={nombre} width="150" />

            <p>Precio: ${precio}</p>

            <p>Categoria: {categoria}</p>

        </article>
    )

}

export default TarjetaProductos