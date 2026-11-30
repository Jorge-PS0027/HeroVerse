export default class Atributos {
    #nombre;
    #valor;
    #maximo;
    #minimo;

    constructor(nombre, valor, maximo, minimo) {
        this.#nombre = nombre;
        this.#maximo = maximo;
        this.#minimo = minimo;
        this.#valor = valor;
    }

    get nombre() {
        return this.#nombre;
    }

    get valor() {
        return this.#valor;
    }

    set valor(value) {
        this.#valor = value;
    }

    get maximo() {
        return this.#maximo;
    }

    get minimo() {
        return this.#minimo;
    }

    aumentar(cantidad) {
        if (typeof cantidad !== "number" || Number.isNaN(cantidad)) {
            return this.valor;
        }

        const valorTemporal = this.valor + cantidad;

        if (valorTemporal > this.#maximo || valorTemporal < this.#minimo) {
            return this.valor;
        }

        this.valor = valorTemporal;
        return this.valor;
    }

    toString() {
        return `${this.#nombre}: ${this.#valor}/${this.#maximo}`;
    }
}

