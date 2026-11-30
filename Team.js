export default class Team {

    #id;
    #nombre;
    #miembros = [];



    constructor(id, nombre, miembros) {
        this.#id = id;
        this.#nombre = nombre;
        this.#miembros = miembros ?? [];

    }




    get id(){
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

    toString() {
        return `Team: ${this.#nombre} Miembros: ${this.#miembros}`;
    }


}