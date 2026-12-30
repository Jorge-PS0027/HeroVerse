import Heroe from "./Heroe.js";
import Villano from "./Villano.js";


export default class Equipo {

    #id;
    #nombre;
    #miembros = [];


    constructor(id, nombre, miembros) {
        this.#id = id;
        this.#nombre = nombre;
        this.#miembros = miembros ?? [];

    }


    get id() {
        return this.#id;
    }

    get nombre() {
        return this.#nombre;
    }

    set nombre(value) {
        this.#nombre = value;
    }

    get miembros() {
        return this.#miembros;
    }

    set miembros(value) {
        this.#miembros = value;
    }

    agregarMiembro(miembro) {
        let equipoHeroes = false;
        let equipoNuevo = false;
        if (!miembro || miembro.id === undefined) {
            return false;
        }
        if (this.#miembros.length === 0) {
            equipoNuevo = true;
        } else {
            for (let i = 0; i < this.#miembros.length; i++) {
                if (this.#miembros[i] instanceof Heroe) {
                    equipoHeroes = true;
                    break;

                }
            }
        }

        for (let i = 0; i < this.#miembros.length; i++) {
            if (this.#miembros[i].id === miembro.id) {
                console.log('Miembro ya existente');
                return false;

            }
        }
        if (equipoNuevo && (miembro instanceof Heroe || miembro instanceof Villano)) {
            this.#miembros.push(miembro);
        } else if (equipoHeroes && miembro instanceof Heroe) {
            this.#miembros.push(miembro);
        } else if (!equipoHeroes && miembro instanceof Villano) {
            this.#miembros.push(miembro);
        } else{
            console.log('Este no encaja en este equipo');
            return false;
        }

        return true;
    }

    borrarMiembro(id) {
        for (let i = 0; i < this.#miembros.length; i++) {
            if (this.#miembros[i].id === id) {
                this.#miembros.splice(i, 1);
                return true;
            }
        }
        return false;
    }

    static crearConMiembros(nombre, listaMiembros) {
        const equipo = new Equipo(null, nombre);

        if (!Array.isArray(listaMiembros)) {
            return equipo;
        }

        for (const miembro of listaMiembros) {
            equipo.agregarMiembro(miembro);
        }

        return equipo;
    }

    toString() {
        let texto = `Equipo: ${this.#nombre}\n`;
        for (const miembro of this.#miembros) {
            texto += `- ${miembro.nombre}\n`;
        }
        return texto;
    }


}