const personaje = {
    nombre: "Tony Stark",
    codeName: "Ironman",
    vivo: false,
    edad: 40,
    coords: {
        Lat: 34.034,
        Lng: -118.70
    },
    trajes: ["Mark I", "Mark V", "Hulkbuster"],
    direccion: {
        zip: "10880, 90265",
        ubicacion: "Malibu, California"
    },
    "ultima-pelicula": "Infinity War"
}

console.log(personaje);
console.log(personaje.edad);
console.log(personaje.direccion.ubicacion);
console.log('Numero de trajes: ', personaje.trajes.length)
console.log('Numero de trajes: ', personaje.trajes[personaje.trajes.length - 1])

let x = "vivo"
console.log("Vivo: ", personaje[x])
console.log("Ultima pelicula: ", personaje["ultima-pelicula"])


// Mas detalles:
delete personaje.edad;
console.log(personaje)

// Agregando una propiedad:
personaje.casado = true;

const entriesPares = Object.entries(personaje);
console.log("===== Entries =====")
entriesPares.forEach(([key, value]) => {
    return console.log(`${key}: ${value}`)
});
console.log(entriesPares)
// Nota: una constante es un objeto que no puede ser reasignado de tipo de dato, pero sus propiedades si pueden ser modificadas. 

Object.freeze(personaje);

personaje.dinero = 1000000000;
personaje.casado = false;
personaje.direccion.ubicacion = "Chile"
console.log(personaje)


// Obtener las propiedad y valores de un objeto
const propiedades = Object.getOwnPropertyNames(personaje);
const valores = Object.values(personaje)
console.log({ propiedades, valores })
