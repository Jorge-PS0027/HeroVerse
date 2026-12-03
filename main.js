
import Atributo from "./Atributo.js";
import Habilidad from "./Habilidad.js";
import Heroe from "./Heroe.js";
import Villano from "./Villano.js";
import Equipo from "./Equipo.js";
import Especializacion from "./Especializacion.js";
import Tanque from "./ramas/Tanque.js";
import Velocista from "./ramas/Velocista.js";
import Telequinetico from "./ramas/Telequinetico.js";
import ControlElemental from "./ramas/ControlElemental.js";
import EspecialistaEnSituacionesAbsurdas from "./ramas/EspecialistaEnSituacionesAbsurdas.js";

console.log("=== 1. CATÁLOGO DE HÉROES Y VILLANOS ===");
// 1. Lamine Tamal
const heroe1 = new Heroe(
    1,
    "Lamine Tamal",
    "Lanzamiento de tamales experto en desapariciones",
    "Jamón",
    "Egocéntrico",
    [
        new Atributo("Fuerza", 90),
        new Atributo("Agilidad", 80),
        new Atributo("Resistencia", 50),
        new Atributo("Velocidad", 80),
        new Atributo("Estrategia", 15)
    ],
    [new Habilidad("Tamalazo fantasma", "Desaparece en medio de la jugada dejando un tamal")]
);

// 2. Kylian Dictador
const heroe2 = new Heroe(
    2,
    "Kylian Dictador",
    "Control mental sobre presidentes de clubes, pero solo si le pagan en tortugas",
    "El banquillo",
    "Autoritario pero esprinta si se asusta",
    [
        new Atributo("Fuerza", 85),
        new Atributo("Agilidad", 95),
        new Atributo("Resistencia", 60),
        new Atributo("Velocidad", 99),
        new Atributo("Estrategia", 80)
    ],
    [new Habilidad("Sprint presidencial", "Acelera al máximo cuando ve un banquillo cerca")]
);

// 3. Negreira
const heroe3 = new Heroe(
    3,
    "Negreira",
    "Rebobina el tiempo 5 segundos para inventarse faltas que no existieron",
    "Que el Barcelona pierda",
    "Soberbio",
    [
        new Atributo("Fuerza", 70),
        new Atributo("Agilidad", 40),
        new Atributo("Resistencia", 30),
        new Atributo("Velocidad", 45),
        new Atributo("Estrategia", 95)
    ],
    [new Habilidad("VAR exprés", "Revisa la jugada y pita penalti imaginario")]
);

// 4. Señor Siesta
const heroe4 = new Heroe(
    4,
    "Señor Siesta",
    "Invoca camas elásticas para que los villanos se duerman en medio del combate",
    "El sonido de una alarma de móvil",
    "Tranquilo",
    [
        new Atributo("Fuerza", 100),
        new Atributo("Agilidad", 20),
        new Atributo("Resistencia", 40),
        new Atributo("Velocidad", 10),
        new Atributo("Estrategia", 50)
    ],
    [new Habilidad("Cabezada letal", "Duerme a cualquiera en segundos")]
);

// 5. El Bicho
const heroe5 = new Heroe(
    5,
    "El Bicho",
    "Al gritar '¡SIUUU!' crea una onda expansiva que aturde a los villanos",
    "Los espejos, no puede evitar pararse a mirar sus propios abdominales",
    "Extremadamente competitivo y se niega a beber otra cosa que no sea agua",
    [
        new Atributo("Fuerza", 99),
        new Atributo("Agilidad", 90),
        new Atributo("Resistencia", 95),
        new Atributo("Velocidad", 92),
        new Atributo("Estrategia", 70)
    ],
    [new Habilidad("Onda SIUUU", "Aturde a todos los rivales con un grito")]
);

// 6. El Jajas
const villano1 = new Villano(
    6,
    "El Jajas",
    "Contagia su risa a la gente haciendo que no puedan parar de reír",
    "Alguien contándole un chiste malísimo",
    "Extremadamente competitivo y se niega a beber otra cosa que no sea agua",
    [
        new Atributo("Fuerza", 99),
        new Atributo("Agilidad", 90),
        new Atributo("Resistencia", 95),
        new Atributo("Velocidad", 92),
        new Atributo("Estrategia", 70)
    ],
    [new Habilidad("Risa contagiosa", "Deja sin aliento a los héroes")],
    "Hacer que toda la ciudad se muera de la risa para poder robar los bancos sin oposición"
);

const catalogoHeroes = [heroe1, heroe2, heroe3, heroe4, heroe5];
const catalogoVillanos = [villano1];

function ignorarMayusculas(texto) {
    return texto.toLocaleLowerCase();
}

function buscarHeroes(nombre, catalogo) {
    for (let i = 0; i < catalogo.length; i++) {
        if (ignorarMayusculas(nombre) === ignorarMayusculas(catalogo[i].nombre)) {
            return catalogo[i];
        }
    }
    return null;
}

function filtrarPorAtributoMinimo(nombreAtributo, valorMinimo, catalogo) {
    const filtrados = [];
    for (const personaje of catalogo) {
        const attr = personaje.atributos?.find(
            (a) => ignorarMayusculas(a.nombre) === ignorarMayusculas(nombreAtributo)
        );
        if (attr && attr.valor > valorMinimo) {
            filtrados.push(personaje);
        }
    }
    return filtrados;
}

console.log("Buscar 'señor siesta':", buscarHeroes("señor siesta", catalogoHeroes)?.nombre);
console.log("Héroes con Velocidad > 80:", filtrarPorAtributoMinimo("Velocidad", 80, catalogoHeroes).map((h) => h.nombre));
console.log(heroe1.toString());
console.log(villano1.toString());

console.log("\n=== 2. DESBLOQUEO DE RAMAS Y POLIMORFISMO ===");
console.log("Desbloquear Tanque en heroe1:", heroe1.desbloquearRama(new Tanque()));
// Intentar desbloquear una segunda rama en el mismo héroe debe devolver false
console.log("Intentar segunda rama en heroe1:", heroe1.desbloquearRama(new Velocista()));
// Intentar pasar algo que no sea Especializacion debe devolver false
console.log("Intentar pasar objeto inválido en heroe2:", heroe2.desbloquearRama({ nombre: "Falsa" }));
console.log("Desbloquear Velocista en heroe2:", heroe2.desbloquearRama(new Velocista()));

// Probar polimorfismo recorriendo varias ramas
const ramasPrueba = [
    heroe1.especializacion,
    heroe2.especializacion,
    new Telequinetico(),
    new ControlElemental(),
    new EspecialistaEnSituacionesAbsurdas()
];

for (const rama of ramasPrueba) {
    if (rama instanceof Especializacion) {
        console.log(`- [${rama.nombre}]: ${rama.describirRama()}`);
    }
}

console.log("\n=== 3. AÑADIR UNA NUEVA ESPECIALIZACIÓN SIN DUPLICAR REGLAS ===");
class Cronomante extends Especializacion {
    constructor() {
        super(
            "Cronomante",
            "Alteración breve del flujo del tiempo en combates cortos."
        );
    }
}

console.log("Desbloquear nueva rama Cronomante:", heroe3.desbloquearRama(new Cronomante()));
console.log("Descripción de Cronomante:", heroe3.especializacion.describirRama());

console.log("\n=== 4. CREACIÓN DE EQUIPOS CON MÉTODO ESTÁTICO ===");
const equipoPrueba = Equipo.crearConMiembros("Liga de Prueba", [
    heroe1,
    heroe2,
    villano1, // Si tu agregarMiembro bloquea villanos en equipos de héroes, no debería entrar
    heroe1    // Duplicado: tampoco debería entrar si controlas repetidos
]);

console.log("Equipo creado:", equipoPrueba);
console.log(equipoPrueba.toString());