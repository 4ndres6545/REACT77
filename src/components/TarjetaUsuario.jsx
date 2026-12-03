function TarjetaUsuario({ nombre, programa }) {

    return (
        <article style={{ border: '5px solid #934a9d', borderRadius: '10%', padding: '10px' }}>

            <h2>{nombre}</h2>

            <p>Programa: {programa}</p>

        </article>
    )
}

export default TarjetaUsuario