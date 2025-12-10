
function sum (a, b) {
    return a + b;
}

// exporta el módulo (funciones, objetos, variables, clases, etc)
// especificado de este fichero
/**
 * con las llaves se exporta una PROPIEDAD sum que contiene
 * la función sum
 */
module.exports = { sum };