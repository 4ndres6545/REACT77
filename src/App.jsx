
import { Routes, Route } from "react-router-dom";

import Inicio from "./Pages/Inicio";
import Productos from "./Pages/Productos";
import Contacto from "./Pages/Contacto";
import Menu from "./components/Menu";
import PokeApiTable from "./Pages/PokeApiTable";
import DemonSlayer from "./Pages/DemonSlayerApi";

function App() {

    return (
        <>
            <Menu />

            <hr />

            <Routes>
                <Route path="/" element={<Inicio />} />
                <Route path="/productos" element={<Productos />} />
                <Route path="/contacto" element={<Contacto />} />
                <Route path="/pokemons" element={<PokeApiTable />} />
                <Route path="/demonslayer" element={<DemonSlayer />} />
            </Routes>
        </>
    );
}

export default App;
