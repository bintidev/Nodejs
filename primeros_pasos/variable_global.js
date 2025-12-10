/**
 * esto provoca un error, pues el entorno de nodejs es
 * totalmente independiente del navegador y, por tanto,
 * no esta defeinido el objeto window
 */
// console.window('Hola mundo 👋​');

// este comando comprueba que es undefined
console.log(typeof window);

/**
 * variable global a la que se puede acceder desde vualquier
 * parte de una aplicación (navegador, console, entorno, etc.)
 * globalThis nodejs => apunta a una variable/objeto global llamada 'global'
 * globalThis navegador => apunta al objeto global Window
 */
console.log(globalThis);