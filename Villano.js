
export default class Villano {
    #id;
    #nombre;
    #poder;
    #debilidad;
    #personalidad;
    #estadisticas;
    #planMalvado;

    constructor(id, nombre, poder, debilidad, personalidad, estadisticas, planMalvado) {
        this.#id = id;
        this.#nombre = nombre;
        this.#poder = poder;
        this.#debilidad = debilidad;
        this.#personalidad = personalidad;
        this.#estadisticas = estadisticas;
        this.#planMalvado = planMalvado;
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

    get estadisticas() {
        return this.#estadisticas;
    }

    set estadisticas(value) {
        this.#estadisticas = value;
    }

    get planMalvado() {
        return this.#planMalvado;
    }

    set planMalvado(value) {
        this.#planMalvado = value;
    }

    toString() {
        return `Villano: ${this.#nombre} (${this.#personalidad})
                Poder principal: ${this.#poder}
                Debilidad: ${this.#debilidad}
                Plan malvado: ${this.#planMalvado}`;
    }
}



















