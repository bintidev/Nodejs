
// importa el módulo del fichero deseado
/**
 *  NOTA: seria algo equivalente a
 * <script type='module' src='sum.js'></script>
 * ** parecido a como se hace en python y java
 */
const { sum } = require('./sum.js');

console.log(sum(1, 2));