

const carros = ['Ford', 'Mazda', 'Honda', 'Toyota']
let total = carros.length
console.log(total)

let indx = 0
while (carros[indx]) {
    console.log(carros[indx])
    indx++;
}

// Do while
console.warn('DO WHILE')
let j = 0
do {
    console.log(carros[j])
    j++;
} while (carros[j]) 