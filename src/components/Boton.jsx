import { useState } from "react"
import "./Misestilos.css"
const Boton = ()=> {
const[contador, setContador]=useState(0)
const aumentarContador=()=>{
    setContador(contador+1)
    
}

const[contador2, setContador2]=useState(0)
const aumentarContador2=()=>{
    setContador2(contador2+1)
    
} 

const [contador3, setSumar]=useState(0)
const SumarContadores=()=>{
setSumar (contador + contador2)
}
    return(
        <>
        <h1>componente Boton</h1>
       <p> Lorem ipsum dolor sit amet consectetur adipisicing elit. Est pariatur odio perspiciatis explicabo! Ab odio optio, voluptatibus reprehenderit soluta consequuntur ea excepturi aspernatur rerum repellendus iusto, numquam maiores in voluptas.</p>
        <button onClick={aumentarContador} disabled={contador>=10} class="btn-primary">Contador 1</button>
        <button onClick={aumentarContador2}  class="btn-primary">Contador 2 </button>
        <button onClick={SumarContadores}  class="btn-primary">SumarContadores</button>
        <h3>{contador }</h3>
        <p>valor contador 1:{contador}</p>
         <p>valor contador 2:{contador2}</p>
          <p>Resultado:{contador3}</p>
        </>
    )
}
export {Boton}
