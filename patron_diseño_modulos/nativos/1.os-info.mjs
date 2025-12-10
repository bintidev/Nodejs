
// conversión rápida a importación ES Modules con Quick Fixes sugeridos
import os from 'node:os';

/**
 * módulos nativos del entorno de node
 * ** una amplia variedad, útil para obtener
 * información de distintos sistemas
 */
console.log('Información del sistema operativo');
console.log('----------------------------------');

console.log('Nombre del sistema operativo:', os.platform());
console.log('Versión del sistema operativo:', os.version());
console.log('Arquitectura:', os.release());
console.log('CPUs:', os.cpus());
console.log('Memoria libre:', os.freemem() / 1024 / 1024);
console.log('Memoria total:', os.totalmem() / 1024 / 1024);
console.log('Uptime:', os.uptime() / 60 / 60);