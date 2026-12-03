const Tablas = () => {

    const productos = [

        {id:1, nombre: "lipsticks", precio: 2000},
        {id:2, nombre: "Base", precio: 75000},
        {id:3, nombre: "Bloqueador", precio: 150000},
        {id:4, nombre: "Corrector", precio: 58999},

    ]

    return(
        
        <>
        <h1>Renderizado con MAP</h1>
        {
            productos.map((maquillaje) =>(
                <div>
                    <p>Identificador: {maquillaje.id}</p>
                    <h3>Nombre del producto: {maquillaje.nombre}</h3>
                    <p>Precio: {maquillaje.precio}</p>
                    <hr />
                </div>
            ))
        }
        </>
    )
}

export { Tablas }