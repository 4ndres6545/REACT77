import { useState } from "react"

const Formulario = () => {
    const [numero1, setNumero1] = useState('')
    const [numero2, setNumero2] = useState('')
    const [resultado, setResultado] = useState(null)

    const sumarDosNumeros = () => {
        // resultado = numero1 + numero2
        // setResultado(parseint(numero1) + parseint(numero2))
        setResultado(Number(numero1) + Number(numero2))
    }

    return (
        <>
            <h1>Formulario con React</h1>

            <input
                type="number"
                placeholder="Escriba un número"
                value={numero1}
                onChange={(evento) => setNumero1(evento.target.value)}
            />

            <br />
            <br />

            <input
                type="number"
                placeholder="Escriba un número"
                value={numero2}
                onChange={(evento) => setNumero2(evento.target.value)}
            />

            <br />
            <br />

            <button onClick={sumarDosNumeros}>Sumar</button>

            <h5>{numero1}</h5>
            <h5>{numero2}</h5>
            <h2>La suma de los 2 numeros es {resultado}</h2>
        </>
    )
}

export { Formulario }