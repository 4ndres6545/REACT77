const Juegos = () => {

    const juegos = [

        {nombre: "Roblox", categoria: "Experiencias diversas", imagen: "https://tse1.mm.bing.net/th/id/OIP.mqxEOCCIbAkbXa4lxNDNEgAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"},
        {nombre: "Minecraft", categoria: "Supervivencia", imagen: "https://i.pinimg.com/originals/52/53/6c/52536c15e7a102b7d6e3376ac99618df.jpg"},
        {nombre: "Skullgirls", categoria: "RPG Lucha", imagen: "https://th.bing.com/th/id/R.bb75c7f1f609a4c7a9d07a7bae8db217?rik=K6A5iRVQKoR6Jw&pid=ImgRaw&r=0"},

    ]

    return(
        <>
            <h1>Actividad categorias</h1>

            <table border="2">
            <thead>
                <tr>
                    <th>Nombre del juego</th>
                    <th>Categoria</th>
                    <th>Imagen</th>
                </tr>
            </thead>

            <tbody>
            {
                juegos.map((plataforma) => (
                <tr>
                    <td><p>{plataforma.nombre}</p></td>
                    <td><p>{plataforma.categoria}</p></td>
                    <td><img src={plataforma.imagen} width="80"></img></td>
                </tr>

                ))
            }
            
            </tbody>
            </table>
        </>
    )
}

export { Juegos }