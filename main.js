import Heroe from "./Heroe.js";
import Estadisticas from "./Estadisticas.js";
import Villano from "./Villano.js";
import HeroeCopia from "./HeroeCopia.js";

// 1. Lamine Tamal
const stats1 = new Estadisticas(90, 80, 'magico', 50, 80, 15);
const heroe1 = new Heroe(1,'Lamine Tamal', 'Lanzamiento de tamales experto en desapariciones', 'Jamon', 'egocentrico', stats1);


// 2. Kylian Dictador
const stats2 = new Estadisticas(85, 95, 'tactico', 60, 99, 80);
const heroe2 = new Heroe(2,'Kylian Dictador', 'Control mental sobre presidentes de clubes, pero solo si le pagan en tortugas', 'El banquillo', 'Autoritario pero esprinta si se asusta', stats2);

// 3. Negreira
const stats3 = new Estadisticas(70, 40, 'tecnologico', 30, 45, 95);
const heroe3 = new Heroe(3, 'Negreira', 'Rebobina el tiempo 5 segundos para inventarse faltas que no existieron', 'Que el barcelona pierda', 'Soberbio', stats3);

// 4. Señor Siesta
const stats4 = new Estadisticas(100, 20, 'somnoliento', 40, 10, 50);
const heroe4 = new Heroe(4,'Señor Siesta', 'Invoca camas elásticas para que los villanos se duerman en medio del combate', 'El sonido de una alarma de móvil', 'Tranquilo', stats4);

const stats5 = new Estadisticas(99, 90, 'físico', 95, 92, 70);
const heroe5 = new Heroe(5,'El Bicho', 'Al gritar "¡SIUUU!" crea una onda expansiva que aturde a los villanos', 'Los espejos, no puede evitar pararse a mirar sus propios abdominales', 'Extremadamente competitivo y se niega a beber otra cosa que no sea agua', stats5);

const stats6 = new Estadisticas(99, 90, 'físico', 95, 92, 70);
const villano1 = new Villano(6,'El Jajas', 'Contagia su Risa a la gente haciendo que no puedan parar de reir','Alguien contándole un chiste malísimo', 'Extremadamente competitivo y se niega a beber otra cosa que no sea agua', stats6, 'Hacer que toda la ciudad se muera de la risa para poder robar los bancos sin oposición');

const bichoCopia = new HeroeCopia(7, heroe5._nombre, heroe5._poder, heroe5._debilidad, heroe5._personalidad, heroe5._estadisticas, 'Se tropieza al correr');


const catalogoHeroes = [heroe1, heroe2, heroe3, heroe4, heroe5];
const catalogoVillanos = [villano1];

function ignorarMayusculas(texto) {
    return texto.toLocaleLowerCase();
}

function buscarHeroes(nombre, catalogo) {
    for (let i = 0; i < catalogo.length; i++) {
        if (ignorarMayusculas(nombre) === ignorarMayusculas(catalogo[i]._nombre)) {
            return catalogo[i]
        }
    }
}

function filtrarPorEstadisticaNumerica(nombreEstadistica, valorMinimo, catalogo) {
    let filtrados = [];
    for (let i = 0; i < catalogo.length; i++) {
        if (catalogo[i]._estadisticas[nombreEstadistica] > valorMinimo) {
            filtrados.push(catalogo[i]);
        }
    }

    return filtrados;
}

function copiaHeroe(heroe, tara, id) {
    return new HeroeCopia(
        id,
        heroe._nombre,
        heroe._poder,
        heroe._debilidad,
        heroe._personalidad,
        heroe._estadisticas,
        tara
    );
}



console.log(villano1)


//Pruebas del Hito 2

console.log("--- COPIA BARATA ---");
console.log(bichoCopia.toString());
console.log("Media El Bicho original:", heroe5.calcularMediaPoder());
console.log("Media El Bicho copia:", bichoCopia.calcularMediaPoder());

// 2. Cadena de prototipos hasta null
console.log("--- CADENA DE PROTOTIPOS ---");
let proto1 = Object.getPrototypeOf(villano1);       // Villano.prototype
let proto2 = Object.getPrototypeOf(proto1);         // Heroe.prototype
let proto3 = Object.getPrototypeOf(proto2);         // Object.prototype
let proto4 = Object.getPrototypeOf(proto3);         // null

console.log("1. Prototipo de villano1:", proto1);
console.log("2. Prototipo de Villano.prototype:", proto2);
console.log("3. Prototipo de Heroe.prototype:", proto3);
console.log("4. Final de la cadena:", proto4);


