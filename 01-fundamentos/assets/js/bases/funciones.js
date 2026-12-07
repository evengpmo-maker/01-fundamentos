function saludar (nombre) {
    console.log({arguments})
    console.log("Hola Mundo: " + nombre)
    return 1;
}

const valorDelSaludar = saludar('AAA')
console.log('valorDelSaludar: ' + valorDelSaludar)
saludar('Stark', 40, 'Costa Rica', true)


// const saludar2 = function (nombre) {
//     console.log("Hola Mundo 2: ", nombre)
//     console.log("Hola Mundo 2: " + nombre)
// }

const saludarFlecha = (name) => {
    console.log('Hola 3: ', name)
    
}
saludarFlecha('Ctrlz')

// ---------------------
function sumar (a,b) {
    return a+b
}

const sumar2 = (a,b) => a+b
console.log(sumar2(1,2))

// ---------------------

const getAleatorio2 = () => Math.random()
console.log(getAleatorio2())
