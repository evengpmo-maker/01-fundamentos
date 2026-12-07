// function crearPersona (nombre, apellido) {
//     return {nombre, apellido}
// }

const crearPersona = (nombre, apellido) => ({nombre, apellido})

// newPersona = crearPersona('Stark', 'Ctrlz') 
// console.log(newPersona)

// arguments 

function imprimeArgumentos () {
    console.log(arguments)
}

const imprimeArgumentos2 = (name, ...arg) => {
    //console.log({name, arg})
    return arg
}

//const newArgumentos = imprimeArgumentos('AAAA', 'BBBB', true, 4)
const [edad, apellido, casado, saludo] =imprimeArgumentos2('Ctrlz', 20, 'Tsuji', true, 'Hola')
// console.log({edad, apellido, casado, saludo})


// /// Obtener un solo paràmetro:
// const {nombre} = crearPersona('Stark', 'Ctrlz') 
// console.log({nombre})

// 

// Desestructuración de objecto
const imprimePropiedades = ({nombre, codeName, vivo, edad = 15, trajes}) => {
    console.log({nombre})
    console.log({codeName})
    console.log({vivo})
    console.log({edad})
    console.log({trajes})
}

const tony = {
    nombre: "Tony Stark",
    codeName: "Ironman",
    vivo: false,
    edad: 40,
    trajes: ["Mark I", "Mark V", "Hulkbuster"],
}

imprimePropiedades(tony)

/// 
const personaje = {
    nombre: 'Tony Stark',
    edadd: 45,
    profesion: 'Ingeniero'
}

const {nombre, edadd, profession} = personaje