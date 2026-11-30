export default class Heroe {

    #id;
    #nombre;
    #poder;
    #debilidad;
    #personalidad;
    #estadisticas;


    constructor(id, nombre, poder, debilidad, personalidad, estadisticas) {
        this.#id = id;
        this.#nombre = nombre;
        this.#poder = poder;
        this.#debilidad = debilidad;
        this.#personalidad = personalidad;
        this.#estadisticas = estadisticas;
        this._id = id;
        this._nombre = nombre;
        this._poder = poder;
        this._debilidad = debilidad;
        this._personalidad = personalidad;
        this._estadisticas = estadisticas;
    }

    get id() {
        return this.#id;
    }

    set id(value) {
        this.#id = value;
    }

    get nombre() {
        return this.#nombre;
    }

    set nombre(value) {
        this.#nombre = value;
    }

    get poder() {
        return this.#poder;
    }

    set poder(value) {
        this.#poder = value;
    }

    get debilidad() {
        return this.#debilidad;
    }

    set debilidad(value) {
        this.#debilidad = value;
    }

    get personalidad() {
        return this.#personalidad;
    }

    set personalidad(value) {
        this.#personalidad = value;
    }



    toString() {
        return `Héroe: ${this._nombre} (${this._personalidad})
                Poder principal: ${this._poder}
                Debilidad: ${this._debilidad}`

    }

}

