import { useEffect, useState } from "react";

function DemonSlayerApi() {

    const BASE_URL = 'https://www.demonslayer-api.com/api/v1/';
    const endpoint = 'characters?limit=20';

    const [guerreros, setGuerreros] = useState([]);

    useEffect(() => {

        async function obtenerGuerreros() {

            try {

                const respuesta = await fetch(`${BASE_URL}${endpoint}`);

                if (!respuesta.ok) {
                    throw new Error(`Error en el llamado de la Demon Slayer API: ${respuesta.status}`);
                }

                const datos = await respuesta.json();

                setGuerreros(datos.content);

                console.log(datos.content);

            } catch (error) {

                console.error('Hubo un error en esta acción:', error);

            } finally {

                console.log('De todas maneras, Gracias.');

            }
        }

        obtenerGuerreros();

    }, []);

    return (
        <section>
            <h1>Registro de cazadores y demonios</h1>
            <p>Información general de los personajes de Demon Slayer.</p>

            {guerreros.map((guerrero) => (
                <div key={guerrero.id}>
                    <h3>Nombre: {guerrero.name}</h3>
                    <p>Edad: {guerrero.age}</p>
                    <p>Género: {guerrero.gender}</p>
                    <p>Especie: {guerrero.race}</p>
                    <p>Descripción: {guerrero.description}</p>
                    <p>Frase: {guerrero.quote}</p>
                    <img src={guerrero.img} alt={guerrero.name} width="200" height="200" style={{ objectFit: "contain" }}/>
                    <hr />

                </div>
            ))}
        </section>
    );
}

export default DemonSlayerApi;