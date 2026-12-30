export default class Atributo {
    #nombre;
    #valor;
    #maximo = 100;
    #minimo = 0;

    constructor(nombre, valor, maximo = 100, minimo = 0) {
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
        }else if (cantidad < 0){
            cantidad = cantidad * -1;
        }

        const valorTemporal = this.valor + cantidad;

        if (valorTemporal > this.maximo) {
            this.valor = this.maximo;
            return this.maximo;
        }

        this.valor = valorTemporal;
        return this.valor;
    }
    disminuir(cantidad){
        if (typeof cantidad !== "number" || Number.isNaN(cantidad)) {
            return this.valor;
        }else if (cantidad < 0){
            cantidad = cantidad * -1;
        }

        const valorTemporal = this.valor - cantidad;

        if (valorTemporal < this.minimo) {
            this.valor = this.minimo;
            return this.valor;
        }

        this.valor = valorTemporal;
        return this.valor;
    }

    toString() {
        return `${this.#nombre}: ${this.#valor}/${this.#maximo}`;
    }
}

