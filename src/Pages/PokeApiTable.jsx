import { useEffect, useState } from "react";

function PokeApiTable(){

    const BASE_URL = 'https://pokeapi.co/api/v2/';
    const endpoint = 'pokemon?limit=20';

    const [pokemons, setPokemons] = useState ([])

    useEffect(() => {

        async function obtenerPokemons () {

            try {

                const respuesta = await fetch(`${BASE_URL}${endpoint}`)

                console.log(respuesta);

                if (!respuesta.ok){

                    throw new Error(`Error en el llamado de la PokeApi: ${respuesta.status}`)
                }

                const datos = await respuesta.json()
                console.log(datos.results);

                setPokemons(datos.results);

            } catch(error){

                console.error("Hubo un error en esta acción");

            } finally {

                console.log("De todas maneras, gracias.");
            }
        }

        obtenerPokemons()

    }, [])

    return (

        <section>
            <h1>Listado de pokemons</h1>
            <p>Esta es la lista.</p>

            {
                pokemons.map((pokemon) => (
                    <div>
                        <h3>Nombre: {pokemon.name}</h3>
                        <p>Url: {pokemon.url}</p>
                        <hr />
                    </div>
                ))
            }

        </section>

    );
}

export default PokeApiTable;