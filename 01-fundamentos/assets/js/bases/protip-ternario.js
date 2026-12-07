
const esMayor = (a, b) => (a > b) ? a: b ;
const tieneMembresia = (membresia) => (membresia) ? '2 Dolares': '10 dolares'

console.log( esMayor(4,8))
console.log(tieneMembresia(true))


const amigo = true

const amigoArr = [
    'Tony',
    'Hulk',
    'Peter',
    amigo ? 'AAA': 'BBBB',
    esMayor(10, 20)
]
console.log(amigoArr)

// 
const nota = 10
const grado = nota > 90 ? 'A++' :
              nota > 80 ? 'A'   :
              nota > 70 ? 'B'   :
              nota > 60 ? 'C'   : 'F'

console.log({nota, grado})