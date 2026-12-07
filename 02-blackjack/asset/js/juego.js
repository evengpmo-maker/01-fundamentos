import _ from './underscore-esm-min.js'
/**
 * 2C = Two of Clubs (Trebol)
 * 2D = 2 de diamante
 * 2H = 2 de hearts (corazones)
 * 2S = 2 de Spades (spadas)
 */

let deck = []
const tipos = ['C', 'D', 'H', 'S']
const especiales = ['A', 'J', 'Q', 'K']


//////////// Crear Deck (Baraja)
const crearDeck = () => {
    for (let i = 2; i <= 10; i++) {
        for (const tipo of tipos) {
            deck.push(i + tipo)
        }
    }

    for (const tipo of tipos) {
        for (const especial of especiales) {
            deck.push(especial + tipo)
        }
    }

    deck = _.shuffle(deck)
    console.log(deck)

    return deck;
}

crearDeck()

//////////// Pedir Carta
console.warn("PEDIR CARTA")

const pedirCarta = () => {

    if (deck.length === 0) {
        throw 'No hay cartas en la baraja'
    }

    let carta = deck.pop()
    console.log(`Carta retirada: ${carta}`)
    console.log(deck)

    return carta;
}

//deck = []
//pedirCarta()

//////////// VALOR CARTA
console.warn("VALOR CARTA")
// const prueba = '212B'
// console.log(prueba.substring(0, prueba.length - 1))

const valorCarta = (carta) => {

    const valorCarta = carta.substring(0, carta.length - 1)
    return (valorCarta === 'A') ? 11 :
           (valorCarta === 'J' || valorCarta === 'Q' || valorCarta === 'K') ? 10 : Number(valorCarta)
    //    console.log(valorCarta)
    
    // if ( isNaN(valorCarta)  ) {
    //        // console.log("No Es un numero")
    //        puntos = (valorCarta === 'A') ? 11 : 10;
    // } else {
    //     //console.log("Es un numero")
    //     puntos = Number(valorCarta)
    // }
    //console.log(`valorCarta: ${valorCarta}`)
}


const Valor = valorCarta(pedirCarta())
console.log({Valor})