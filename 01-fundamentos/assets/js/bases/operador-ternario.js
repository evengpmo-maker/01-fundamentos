

const dia = 1
const horaActual = 10

let horaApertura
let mensaje
horaApertura = [0, 6].includes(dia) ? 9 : 11;
mensaje = horaActual >= horaApertura ? mensaje = 'Esta abierto' : mensaje = `Esta cerrado, hoy abrimos a las: ${horaApertura}`

// if ( dia === 0 || dia === 6) {
// if ( [0, 6].includes(dia)) {
//     horaApertura = 9
//     console.log('Fin de semana')
// } else {
//     horaApertura = 11
//     console.log('Dia de semana')
// }

// if ( horaActual >= horaApertura ) {
//         mensaje = 'Esta abierto'
// } else {
//         mensaje = `Esta cerrado, hoy abrimos a las: ${horaApertura}` 
// }


console.log({ horaApertura, mensaje })
