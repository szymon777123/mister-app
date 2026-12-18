// Genera comunidad.json: ejercicios generales con los que arranca la sección Comunidad.
// Uso: node tools/gen-comunidad.js  (solo para la primera versión; después el archivo se edita
// desde el modo administrador de la app y se sube a GitHub).
const fs = require('fs'), path = require('path');
const R = '#e5383b', B = '#2f6fed', Y = '#f5c400', W = '#ffffff';
const MC = { ball: W, cone: '#f2780c', marker: '#ffb020', ring: '#f2780c', pole: '#ffd21f', hurdle: '#ffd21f', ladder: '#ffd21f', dummy: '#1f6fe5', goal: W, mini: W, flag: '#e2333d' };
const p = (x, y, c, n = '') => ({ t: 'p', x, y, c, n });
const m = (k, x, y, r) => ({ t: 'm', k, x, y, c: MC[k], ...(r ? { r } : {}) });
const l = (k, x1, y1, x2, y2, c = W) => ({ t: 'l', k, x1, y1, x2, y2, c });
const a = (k, x1, y1, x2, y2, c = Y) => ({ t: 'a', k, x1, y1, x2, y2, c });
const ALL = ['Prebenjamín', 'Benjamín', 'Alevín', 'Infantil', 'Cadete', 'Juvenil', 'Senior'];
const from = c => ALL.slice(ALL.indexOf(c));
let n = 0;
const ex = (name, cats, tags, o, bg, items) => ({
  cid: 'c' + String(++n).padStart(3, '0'), name, cats, tags, by: 'Míster', added: '2026-12-18',
  intro: '', desc: '', keys: '', mat: '', dur: '', minp: '', emin: '', emax: '', an: '', la: '', ...o, draws: [{ bg, items }]
});
const E = [
  ex('Rondo 3v1 en triángulo', ['Prebenjamín', 'Benjamín', 'Alevín'], ['calentamiento', 'posesión'],
    { dur: '10', minp: '4', emin: '6', emax: '11', an: '8', la: '8', mat: '3 conos, balones y petos', intro: 'Tres pasan, uno intenta robar. El primer rondo de cualquier equipo.', desc: 'Triángulo de 8 m. Los tres de fuera se pasan el balón sin salir de su cono. Si el del medio toca el balón, cambia con quien lo perdió.', keys: 'Mirar antes de recibir, pase con el interior, apoyarse en el compañero libre.' }, 'cuadrado',
    [m('cone', 50, 14), m('cone', 14, 82), m('cone', 86, 82), p(50, 20, R, '1'), p(19, 78, R, '2'), p(81, 78, R, '3'), p(50, 58, B), m('ball', 54, 23), l('pass', 48, 23, 22, 74), l('pass', 24, 78, 76, 78), l('run', 50, 56, 38, 46, Y)]),
  ex('Los semáforos: conducción', ['Prebenjamín', 'Benjamín'], ['calentamiento', 'conducción', 'coordinación'],
    { dur: '8', minp: '6', emin: '5', emax: '9', an: '20', la: '20', mat: '4 conos y un balón por jugador', intro: 'Conducción libre que cambia de ritmo según el color que dice el entrenador.', desc: 'Todos conducen dentro del cuadrado. Verde: rápido. Amarillo: despacio y con la suela. Rojo: pisar el balón y quedarse quieto. Añadir colores con gestos (sentarse, cambiar de pie…).', keys: 'Balón cerca del pie, cabeza levantada, usar las dos piernas.' }, 'cuadrado',
    [m('cone', 10, 10), m('cone', 90, 10), m('cone', 10, 90), m('cone', 90, 90), p(25, 30, R), p(60, 25, B), p(75, 60, R), p(35, 70, B), p(55, 50, Y), l('drib', 27, 34, 45, 55), l('drib', 62, 29, 82, 40), l('drib', 73, 64, 58, 82), l('drib', 33, 66, 18, 48)]),
  ex('1v1 a miniporterías', ['Benjamín', 'Alevín', 'Infantil'], ['1v1', 'regate', 'finalización'],
    { dur: '12', minp: '4', emin: '7', emax: '13', an: '15', la: '20', mat: '2 miniporterías, conos y balones', intro: 'Duelo directo: el defensor da el pase y sale a defender.', desc: 'El defensor pasa al atacante y sale a por él. El atacante intenta marcar en la miniportería contraria; si el defensor roba, puede marcar en la otra. Se cambian los papeles en cada repetición.', keys: 'Atacar con velocidad, finta antes del contacto, el defensor perfila hacia fuera.' }, 'cuadrado',
    [m('mini', 50, 6), m('mini', 50, 94, 180), m('cone', 20, 30), m('cone', 80, 30), m('cone', 20, 70), m('cone', 80, 70), p(50, 76, R, '9'), p(50, 30, B, '4'), l('pass', 50, 33, 50, 72), l('drib', 52, 72, 62, 14), l('run', 48, 34, 56, 50, Y)]),
  ex('Pases por parejas con cambio de posición', ['Prebenjamín', 'Benjamín', 'Alevín'], ['pase', 'técnica'],
    { dur: '10', minp: '4', emin: '6', emax: '12', an: '15', la: '10', mat: 'Conos y un balón por pareja', intro: 'Pase y sigue: técnica de pase y control en movimiento.', desc: 'Parejas enfrentadas a 10 m. Pase al compañero y correr a su cono por fuera. Variantes: control orientado, pase con la pierna mala, dos toques máximo.', keys: 'Control hacia el lado del siguiente pase, golpeo firme con el interior.' }, 'rect_h',
    [m('cone', 20, 25), m('cone', 120, 25), m('cone', 20, 75), m('cone', 120, 75), p(26, 25, R, '1'), p(114, 25, R, '2'), p(26, 75, B, '3'), p(114, 75, B, '4'), l('pass', 30, 25, 110, 25), l('run', 26, 31, 104, 40, Y), l('pass', 110, 75, 30, 75)]),
  ex('Rondo 4v2 con transición', ['Alevín', 'Infantil', 'Cadete', 'Juvenil', 'Senior'], ['calentamiento', 'posesión'],
    { dur: '12', minp: '6', emin: '10', emax: '', an: '12', la: '12', mat: '4 conos, balones y petos', intro: 'Cuatro fuera, dos dentro. Si roban, salen jugando.', desc: 'Cuadrado de 12×12 m. Los de fuera conservan a dos toques; si los defensores recuperan, conducen fuera del cuadrado y cambian con quien perdió el balón.', keys: 'Perfil abierto, pase al pie contrario, moverse para dar línea de pase.' }, 'cuadrado',
    [m('cone', 16, 16), m('cone', 84, 16), m('cone', 16, 84), m('cone', 84, 84), p(50, 14, R, '6'), p(86, 50, R, '8'), p(50, 86, R, '10'), p(14, 50, R, '4'), p(44, 46, B), p(57, 56, B), m('ball', 54, 17), l('pass', 50, 16, 83, 48), l('pass', 84, 53, 53, 84), l('run', 45, 48, 70, 32, Y)]),
  ex('Circuito de coordinación con balón', ['Prebenjamín', 'Benjamín', 'Alevín'], ['coordinación', 'calentamiento'],
    { dur: '12', minp: '6', emin: '6', emax: '12', mat: 'Escalera, 2 vallas, 3 picas y miniportería', intro: 'Escalera, vallas, eslalon y tiro: activación completa.', desc: 'Salen de uno en uno: escalera de coordinación, saltar dos vallas, recoger el balón, eslalon entre picas y tiro a la miniportería. Vuelven por fuera conduciendo.', keys: 'Apoyos rápidos, brazos activos, últimos toques cortos antes del tiro.' }, 'cuadrado',
    [m('ladder', 24, 22), m('hurdle', 48, 22), m('hurdle', 60, 22), m('ball', 74, 22), m('pole', 74, 40), m('pole', 74, 56), m('pole', 74, 72), m('mini', 40, 92, 180), p(8, 22, R), l('run', 12, 22, 68, 22, Y), l('drib', 76, 28, 66, 80), l('pass', 64, 82, 44, 90)]),
  ex('Salida de balón 3v2 + portero', ['Alevín', 'Infantil', 'Cadete', 'Juvenil', 'Senior'], ['salida de balón', 'táctica'],
    { dur: '15', minp: '6', emin: '10', emax: '', an: '40', la: '30', mat: '2 miniporterías, conos y petos', intro: 'Superioridad desde el portero para superar la primera presión.', desc: 'Portero y tres defensas contra dos delanteros. Punto si los rojos conducen por la línea de conos; si roban, atacan las miniporterías.', keys: 'Altura y anchura de los centrales, el portero como jugador libre, atraer y soltar.' }, 'medio_inf',
    [m('mini', 30, 6), m('mini', 70, 6), m('cone', 10, 30), m('cone', 50, 30), m('cone', 90, 30), p(50, 70, Y, '1'), p(22, 56, R, '2'), p(78, 56, R, '4'), p(50, 48, R, '3'), p(40, 40, B), p(63, 38, B), l('pass', 50, 68, 25, 58), l('run', 78, 54, 88, 36), l('pass', 24, 54, 48, 49)]),
  ex('Finalización tras pared', [], ['finalización'],
    { dur: '15', minp: '8', emin: '', emax: '', an: '35', la: '30', mat: 'Portería, conos y balones', intro: 'Combinación corta y disparo a portería en menos de tres toques.', desc: 'Fila en la frontal: pase al pivote, pared, desmarque y remate. Alternar perfil derecho e izquierdo cada 5 minutos.', keys: 'Pase tenso, desmarque al espacio, golpeo con el interior.' }, 'medio_sup',
    [m('goal', 50, 4), p(50, 9, Y, '1'), m('cone', 40, 62), m('cone', 60, 62), p(40, 58, R, '9'), p(60, 40, R, '10'), l('pass', 41, 56, 58, 42), l('pass', 58, 38, 50, 28), l('run', 42, 56, 48, 30, Y), l('pass', 49, 26, 52, 10)]),
  ex('Centros y remate 2v1', from('Alevín'), ['finalización', 'centros'],
    { dur: '15', minp: '6', emin: '10', emax: '', an: '40', la: '35', mat: 'Portería, conos y balones', intro: 'Desborde por banda, centro y dos rematadores contra un defensor.', desc: 'El extremo conduce por banda y centra. Dos atacantes atacan primer y segundo palo contra un defensor y el portero. Rotar posiciones.', keys: 'Centro tenso al espacio, rematadores cruzan las carreras, atacar el balón.' }, 'medio_sup',
    [m('goal', 50, 4), p(50, 9, Y, '1'), p(88, 50, R, '7'), p(40, 46, R, '9'), p(58, 52, R, '10'), p(48, 30, B, '4'), l('drib', 88, 46, 90, 22), l('pass', 88, 20, 46, 16), l('run', 40, 42, 56, 16, Y), l('run', 58, 48, 40, 22, Y)]),
  ex('Juego de posición 5v5 + 2 comodines', from('Infantil'), ['posesión', 'táctica'],
    { dur: '18', minp: '12', emin: '12', emax: '', an: '40', la: '30', mat: 'Petos de 3 colores y conos', intro: 'Conservar y progresar con dos comodines exteriores.', desc: '5v5 en 40×30 m con un comodín en cada fondo. Punto cada vez que el balón va de un comodín a otro pasando por un jugador interior.', keys: 'Triángulos, jugar con el tercer hombre, cambio de orientación.' }, 'rect_h',
    [p(8, 50, Y, 'C'), p(132, 50, Y, 'C'), p(35, 25, R), p(35, 75, R), p(65, 50, R), p(95, 28, R), p(100, 72, R), p(50, 38, B), p(52, 64, B), p(80, 40, B), p(84, 62, B), p(115, 50, B), l('pass', 10, 50, 33, 27), l('pass', 37, 27, 63, 48), l('pass', 67, 50, 93, 30)]),
  ex('Presión tras pérdida 4v4 + 3', from('Infantil'), ['presión', 'transición'],
    { dur: '16', minp: '11', emin: '12', emax: '', an: '30', la: '25', mat: 'Petos de 3 colores y conos', intro: 'Al perder, cinco segundos para recuperar.', desc: '4v4 más 3 comodines con el equipo que tiene el balón. Si un equipo pierde el balón, tiene 5 segundos para recuperarlo; si lo consigue, punto doble.', keys: 'Reacción inmediata, cerrar líneas de pase, presión del jugador más cercano.' }, 'rect_h',
    [a('rectd', 15, 12, 125, 88, R), p(10, 50, Y, 'C'), p(130, 50, Y, 'C'), p(70, 12, Y, 'C'), p(40, 35, R), p(45, 68, R), p(85, 30, R), p(95, 70, R), p(55, 50, B), p(70, 75, B), p(100, 50, B), p(75, 40, B), l('run', 42, 38, 52, 47, Y), l('run', 83, 33, 76, 37, Y)]),
  ex('Transiciones 3v2 + 2v1', from('Infantil'), ['transición', 'ataque'],
    { dur: '18', minp: '10', emin: '12', emax: '', an: '50', la: '35', mat: '2 porterías, conos y petos', intro: 'Ataque en superioridad y vuelta inmediata en contraataque.', desc: 'Tres rojos atacan contra dos azules. Al terminar la jugada, los dos azules salen 2v1 hacia la otra portería contra el último rojo.', keys: 'Fijar al defensor antes de soltar, ocupar las tres calles, finalizar rápido.' }, 'campo_h',
    [m('goal', 145, 50, 90), m('goal', 6, 50, 270), p(140, 50, Y, '1'), p(11, 50, Y, '1'), p(60, 25, R), p(55, 50, R), p(60, 75, R), p(100, 40, B), p(102, 62, B), l('drib', 59, 50, 85, 50), l('run', 62, 27, 118, 32, Y), l('run', 62, 73, 118, 68, Y)]),
  ex('Partidillo 3v3 a cuatro miniporterías', ['Prebenjamín', 'Benjamín', 'Alevín'], ['partido', 'juego real'],
    { dur: '15', minp: '6', emin: '6', emax: '12', an: '25', la: '20', mat: '4 miniporterías y petos', intro: 'Muchos goles, muchas decisiones: cambiar de lado cuando hay presión.', desc: '3v3 sin porteros. Cada equipo defiende dos miniporterías y ataca otras dos. Partidos de 3 minutos con descanso activo.', keys: 'Levantar la cabeza, cambiar el juego hacia la portería libre.' }, 'cuadrado',
    [m('mini', 25, 6), m('mini', 75, 6), m('mini', 25, 94, 180), m('mini', 75, 94, 180), p(30, 70, R), p(55, 60, R), p(75, 75, R), p(30, 35, B), p(50, 40, B), p(70, 30, B), l('pass', 55, 57, 75, 40), l('drib', 30, 67, 22, 20)]),
  ex('Partido condicionado a tres zonas', ['Alevín', 'Infantil'], ['partido', 'táctica'],
    { dur: '20', minp: '12', emin: '10', emax: '14', mat: 'Petos y conos', intro: 'Partido real con una regla que obliga a pasar por el centro.', desc: '7v7 en campo dividido en tres zonas. Para marcar, el balón debe haber pasado por la zona central. Gol tras recuperación en campo rival vale doble.', keys: 'Juntar líneas, ocupar el carril central, presión tras pérdida.' }, 'f7',
    [a('rectd', 4, 48, 96, 94), p(50, 128, R, '1'), p(30, 105, R), p(70, 105, R), p(50, 80, R), p(30, 60, R), p(70, 58, R), p(50, 40, R), p(50, 14, B, '1'), p(35, 36, B), p(65, 36, B), p(50, 62, B)]),
];
const out = { app: 'mister', tipo: 'comunidad', actualizado: '2026-12-18', ejercicios: E };
fs.writeFileSync(path.join(__dirname, '..', 'comunidad.json'), JSON.stringify(out, null, 1));
console.log('comunidad.json:', E.length, 'ejercicios');
