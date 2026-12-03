import { useState } from "react"
import "./calculadora.css"

const Calculadora = () => {

    const [numero, setNumero] = useState("0")
    const [numero1, setNumero1] = useState(null)
    const [operacion, setOperacion] = useState(null)
    const [nuevoNumero, setNuevoNumero] = useState(false)

    // Seleccionar números
    const seleccionarNumero = (valor) => {

        if (numero === "0" || nuevoNumero) {
            setNumero(valor)
            setNuevoNumero(false)
        } else {
            setNumero(numero + valor)
        }
    }

    // Seleccionar operación
    const seleccionarOperacion = (op) => {

        setNumero1(Number(numero))
        setOperacion(op)
        setNuevoNumero(true)
    }

    // Realizar operación
    const calcular = () => {

        if (numero1 === null || operacion === null) {
            return
        }

        const numero2 = Number(numero)
        let resultado = 0

        if (operacion === "+") {
            resultado = numero1 + numero2
        }

        if (operacion === "-") {
            resultado = numero1 - numero2
        }

        if (operacion === "*") {
            resultado = numero1 * numero2
        }

        if (operacion === "/") {

            if (numero2 === 0) {
                setNumero("Error")
                setNumero1(null)
                setOperacion(null)
                setNuevoNumero(true)
                return
            }

            resultado = numero1 / numero2
        }

        setNumero(String(resultado))
        setNumero1(null)
        setOperacion(null)
        setNuevoNumero(true)
    }

    // Limpiar calculadora
    const limpiar = () => {
        setNumero("0")
        setNumero1(null)
        setOperacion(null)
        setNuevoNumero(false)
    }

    return (
        <div className="calculadora">

            <h1 className="titulo">Mi Calculadora</h1>

            <h2 className="pantalla">{numero}</h2>

            <div className="botones">

                <button className="limpiar" onClick={limpiar}>C</button>

                <button className="operador" onClick={() => seleccionarOperacion("/")}>÷</button>

                <button className="operador" onClick={() => seleccionarOperacion("*")}>×</button>

                <button className="operador" onClick={() => seleccionarOperacion("-")}>-</button>

                <button className="numero" onClick={() => seleccionarNumero("7")}>7</button>

                <button className="numero" onClick={() => seleccionarNumero("8")}>8</button>

                <button className="numero" onClick={() => seleccionarNumero("9")}>9</button>

                <button className="operador" onClick={() => seleccionarOperacion("+")}>+</button>

                <button className="numero" onClick={() => seleccionarNumero("4")}>4</button>

                <button className="numero" onClick={() => seleccionarNumero("5")}>5</button>

                <button className="numero" onClick={() => seleccionarNumero("6")}>6</button>

                <button className="numero" onClick={() => seleccionarNumero("1")}>1</button>

                <button className="numero" onClick={() => seleccionarNumero("2")}>2</button>

                <button className="numero" onClick={() => seleccionarNumero("3")}>3</button>

                <button className="numero" onClick={() => seleccionarNumero("0")}>0</button>

                <button className="igual" onClick={calcular}>=</button>

            </div>

        </div>
    )
}

export { Calculadora }