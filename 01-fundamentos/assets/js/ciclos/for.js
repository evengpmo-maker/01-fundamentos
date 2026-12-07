

const heroes = ['Batman', 'Superman', 'Mujer Maravilla', 'Aquaman']

// For each
console.warn('Heroes')
heroes.forEach( (heroe)=> {
    console.log(heroe)
})

// For in
console.warn('For in')
for ( let i in heroes ) {
    console.log(heroes[i])
}

// For of
console.warn('For of')
for (let heroe of heroes ) {
    console.log(heroe)
}