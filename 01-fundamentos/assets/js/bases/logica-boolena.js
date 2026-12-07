
const regresaTrue = ()=> {
    console.log('Regresa True')
    return true
}

const regresaFalso = ()=> {
    console.log('Regresa Falso')
    return false
}

// 
console.warn('Negando los booleanos')
console.log(true)
console.log(!true)
console.log(!false)
console.log(!regresaFalso())

// 
console.warn('AND')
console.log(true && true ) // true
console.log(true && false ) // false

//
console.log('========')
console.log( regresaFalso() && regresaTrue()) // false
console.log( regresaTrue() && regresaFalso()) // false

// OR
console.warn('OR')
console.log( true || false)
console.log( false || false)
console.log( regresaTrue() || regresaFalso())
console.log( regresaFalso() || regresaTrue())


// Asignaciones:
console.warn('Asignaciones')

const soyUndefined = undefined
const soyNull = null
const soyFalso = false

const a1 = false && 'Hola Mundo' && 150
const a2 = 'Hola' && 'Mundo' && soyFalso && true;
const a3 = soyFalso || 'Ya no soy falso';
const a4 = soyFalso ||soyUndefined || soyNull || 'Ya no soy falso de nuevo'
console.log({a1, a2, a3})