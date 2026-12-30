import Heroe from "../domain/Heroe.js";
import Atributo from "../domain/Atributo.js";


function mostrarSeccion(idSeccion) {
    const secciones = document.querySelectorAll("section")

    for (let i = 0; i < secciones.length; i++) {
        const seccion = secciones[i];
        if (idSeccion === seccion.id || idSeccion === "todas") {
            seccion.hidden = false;
        }else {
            seccion.hidden = true;
        }
    }
}

function buscarHeroes(id, catalogo) {
    const idNum = Number(id);
    for (let i = 0; i < catalogo.length; i++) {
        if (idNum === catalogo[i].id) {
            return catalogo[i];
        }
    }
    return null;
}
function buscarHeroesPorTexto(catalogo, texto) {
    const textobuscar = texto.trim().toLowerCase();
    if (!textobuscar) return catalogo;

    const resultados = [];
    for (let i = 0; i < catalogo.length; i++) {
        const h = catalogo[i];
        const coincideNombre = h.nombre.toLowerCase().includes(textobuscar);
        const coincidePoder = h.poder.toLowerCase().includes(textobuscar);
        const coincidePersonalidad = h.personalidad.toLowerCase().includes(textobuscar);

        if (coincideNombre || coincidePoder || coincidePersonalidad) {
            resultados.push(h);
        }
    }
    return resultados;
}
function ignorarMayusculas(texto) {
    return texto.toLocaleLowerCase();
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
function crearHeroe(id, nombre, poder, debilidad, personalidad) {
    return new Heroe(
        Number(id),
        nombre,
        poder,
        debilidad,
        personalidad,
        [
            new Atributo("Fuerza", 99),
            new Atributo("Agilidad", 90),
            new Atributo("Resistencia", 95),
            new Atributo("Velocidad", 92),
            new Atributo("Estrategia", 70),
        ]
    );
}
function editarHeroe(catalogo, id, nombre, poder, debilidad, personalidad) {
   const heroe = buscarHeroes(id, catalogo);
   if (heroe === null) {
       alert('Ese Heroe no existe');
       return;
   }
   heroe.nombre = nombre;
   heroe.poder = poder;
   heroe.debilidad = debilidad;
   heroe.personalidad = personalidad;

   return heroe;
}
function eliminarHeroe(catalogo, id) {
    const idNum = Number(id);

    for (let i = 0; i < catalogo.length; i++) {
        if (catalogo[i].id === idNum) {
            const eliminado = catalogo[i];
            catalogo.splice(i, 1);
            return eliminado;
        }
    }

    alert("Ese Heroe no existe");
    return null;
}
function abrirFichaHeroe(id, catalogo) {
    const heroe = buscarHeroes(id, catalogo);
    const modal = document.getElementById("modal-heroe");
    const ficha = document.getElementById("ficha-heroe");
    if (!heroe || !modal || !ficha) return;

    ficha.innerHTML = `
    <h3>${heroe.nombre} (#${heroe.id})</h3>
    <p><strong>Poder:</strong> ${heroe.poder}</p>
    <p><strong>Debilidad:</strong> ${heroe.debilidad}</p>
    <p><strong>Personalidad:</strong> ${heroe.personalidad}</p>
  `;

    modal.showModal();
}

function crearHeroeClon(original, catalogo) {
    if (!original) return null;

    let maxId = 0;
    for (let i = 0; i < catalogo.length; i++) {
        if (catalogo[i].id > maxId) {
            maxId = catalogo[i].id;
        }
    }

    const clon = new Heroe(
        maxId + 1,
        `${original.nombre} (Clon)`,
        original.poder,
        original.debilidad,
        original.personalidad,
        [
            new Atributo("Fuerza", 50),
            new Atributo("Agilidad", 50),
            new Atributo("Resistencia", 55),
            new Atributo("Velocidad", 52),
            new Atributo("Estrategia", 30),
        ]
    );
    catalogo.push(clon);
    return clon;
}
function ejecutarEventoCaos(catalogo, villanos  = []){
    const log = document.getElementById('log-caos');
    if (!log) return;
    const eventos = [
        () => {
            if (villanos.length === 0){
                return "¡Alerta! Se ha liberado un villano anónimo.";
            }
            const idx = Math.floor(Math.random() * villanos.length);
            const villano = villanos[idx];
            return `¡Alerta! Se ha liberado a ${villano.nombre}: ${villano.plan ?? villano.poder}.`;
        },
        () => {
            const secciones = document.querySelectorAll("section");

            if (secciones.length === 0) {
                return "No queda ninguna sala que destruir.";
            }

            const idx = Math.floor(Math.random() * secciones.length);
            const sala = secciones[idx];
            sala.hidden = true;
            return `¡Bum! Se ha destruido (ocultado) la sala #${sala.id || idx}.`;
        },
        () => {
            if (catalogo.length === 0){
                return "No hay héroes para duplicar.";
            }
            const idx = Math.floor(Math.random() * catalogo.length);
            const clon = crearHeroeClon(catalogo[idx], catalogo);
            return `¡Duplicado! Ahora existe ${clon.nombre} con ID #${clon.id}.`;
        },
        () => {
            return "NOTIFICACIÓN DE EMERGENCIA: Revisad el perímetro de HeroVerse los protocolos de alerta han saltado!!!.";
        }
    ];
    const indice = Math.floor(Math.random() * eventos.length);
    const mensaje = eventos[indice]();

    console.log("[NO PULSAR]", mensaje, catalogo);
    log.innerHTML = `<p>${mensaje}</p>`;
}

export function initEventos(heroes, villanos = []) {
    const crear = document.getElementById("form-crear");
    const editar = document.getElementById("form-editar");
    const eliminar = document.getElementById("form-eliminar");
    const buscarId = document.getElementById("form-buscar-id");
    const formBuscarTexto = document.getElementById("form-buscar-texto");
    const formFiltroAtributo = document.getElementById("form-filtro-atributo");
    const modal = document.getElementById("modal-heroe");
    const cerrarModal = document.getElementById("cerrar-modal");
    const btnNoPulsar = document.getElementById("btn-no-pulsar");
    if (!crear || !editar || !eliminar) return;


    crear.addEventListener("submit", (event) => {
        event.preventDefault();

        const nuevoHeroe = crearHeroe(
            event.target.id.value,
            event.target.nombre.value,
            event.target.poder.value,
            event.target.debilidad.value,
            event.target.personalidad.value
        );

        heroes.push(nuevoHeroe);
        console.log("Héroes:", heroes);
        console.log("Es Heroe?:", nuevoHeroe instanceof Heroe);
        crear.reset();
    });

    editar.addEventListener("submit", (event) => {
        event.preventDefault();
        const Heroeeditado = editarHeroe(
            heroes,
            event.target.id.value,
            event.target.nombre.value,
            event.target.poder.value,
            event.target.debilidad.value,
            event.target.personalidad.value
        );
        if (Heroeeditado) {
            console.log("Heroeeditado:", Heroeeditado);
            editar.reset()
        }
    })

    eliminar.addEventListener("submit", (event) => {
        event.preventDefault();
        const Heroeeliminado = eliminarHeroe(
            heroes,
            event.target.id.value,
        );

        if (Heroeeliminado) {
            console.log("Heroeeliminado:", Heroeeliminado);
            eliminar.reset();
        }
    })

    buscarId?.addEventListener("submit", (event) => {
        event.preventDefault();
        const encontrado = buscarHeroes(event.target.id.value, heroes);
        if (!encontrado) {
            alert("Ese Heroe no existe");
            return;
        }

        abrirFichaHeroe(encontrado.id, heroes);
    })

    formBuscarTexto?.addEventListener("submit", (event) => {
        event.preventDefault();
        const encontrados = buscarHeroesPorTexto(heroes, event.target.texto.value);
        if (encontrados.length === 0) {
            alert('No hay heroes que coincidan con el texto')
            return;
        }
        abrirFichaHeroe(encontrados[0].id, heroes)
    });

    formFiltroAtributo?.addEventListener("submit", (event) => {
        event.preventDefault();
        const filtrados = filtrarPorAtributoMinimo(
            event.target.atributo.value,
            Number(event.target.minimo.value),
            heroes
        );

        if (filtrados.length === 0) {
            alert("Ningún héroe cumple ese filtro");
            return;
        }

        abrirFichaHeroe(filtrados[0].id, heroes)
    });
    cerrarModal?.addEventListener("click", () => {
        modal?.close();
    });

    btnNoPulsar?.addEventListener("click", (event) => {
        event.preventDefault();
        ejecutarEventoCaos(heroes, villanos);
    })

    initNavegacion();
}

function initNavegacion(){
    const botones = document.querySelectorAll('#nav-secciones button');
    if (botones.length === 0) return;

    for (let i = 0; i < botones.length; i++) {
        botones[i].addEventListener('click', (event) => {
            event.preventDefault();
            const destino = botones[i].getAttribute("data-seccion")
            mostrarSeccion(destino);
        });
    }
    mostrarSeccion("sec-gestion");
}