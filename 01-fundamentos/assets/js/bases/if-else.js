
let a = 10

if ( a>=10 ) {
    console.log('A es mayor o igual a 10')
}

console.log('Fin del programa')

// Dias
const hoy = new Date()
const dia = hoy.getDay() // 0: Domingo, 1: Lunes, 2: Martes ...

console.log({hoy, dia})

if ( dia === 5 ) {
    console.log('Hoy es viernes')
} else if ( dia === 0) {
    console.log('Hoy es domingo')
} else if ( dia === 1 ) {
    console.log('Hoy es Lunes')
}

//
newdia = 3
const diaLetras = ['Domingo', 'Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes', 'Sabado'];
const diasLetras2 = {
    0: 'Domingo',
    1: 'Lunes',
    2: 'Martes',
    3: 'Miercoles',
    4: 'Jueves',
    5: 'Viernes',
    6: 'Sabado'
}
console.log(diaLetras[newdia])
console.log(diasLetras2[newdia])