let a = 10
let b = 20
a = 30
console.log(a,b)

let juan = {
    nombre: 'Juan'
}
ana = {...juan}
ana.nombre = 'Ana'
console.log({juan, ana})

// 
const cambiaNombre = ({...persona}) => {
    persona.nombre = 'Tony'
    return persona
}

const Peter = { nombre: 'Peter' }
const Tony = cambiaNombre(Peter)
console.log({Peter, Tony})

// Arreglos:
const frutas = ['Manzana', 'Naranja', 'Pera']
const nuevaFrutas = [...frutas]
//const nuevaFrutas = frutas.slice()
nuevaFrutas.push('Mango')
console.table({frutas, nuevaFrutas})