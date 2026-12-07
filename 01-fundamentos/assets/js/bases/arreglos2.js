let juegos = ["Mario", "Zelda", "Megaman", "Chrono"];
console.log("Longitud del array: ", juegos.length);

let primerJuego = juegos[0];
let ultimoJuego = juegos[juegos.length - 1];

console.log(`El primer juego es ${primerJuego} y el ultimo juego es ${ultimoJuego}`);   

juegos.forEach((elemento, indice, array) => {
    console.log({elemento, indice, array})
})

let nuevaLongitud = juegos.push("F-zero");
console.log(`Nueva Longitud: ${nuevaLongitud} -> `, `${juegos}`);

let nuevaLongitud2 = juegos.unshift("Fire Emblem");
console.log(`Nueva Longitud: ${nuevaLongitud2} -> `, `${juegos}`);

let juegoBorrado = juegos.pop()
console.log(`Juego Borrado: ${juegoBorrado} -> `, `${juegos}`, juegos.length);

let posicion = 1;
console.log({juegos})
let juegosBorrados = juegos.splice(posicion, 2);
console.log({juegosBorrados, juegos});

let megamanIndex = juegos.indexOf("Megaman");
console.log({megamanIndex});