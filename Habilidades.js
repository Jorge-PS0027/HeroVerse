import Atributos from "./Atributos.js";

export default class Habilidades {
    #nombre;
    #potencia;
    #atributo;

    constructor(nombre, potencia, atributo) {
        this.#nombre = nombre;
        this.#potencia = potencia;
        this.#atributo = atributo;
    }

    get nombre() {
        return this.#nombre;
    }

    get potencia() {
        return this.#potencia;
    }

    get atributo() {
        return this.#atributo;
    }

    activar() {
        return `${this.#nombre} activada con potencia ${this.#potencia}`;
    }

    toString() {
        const infoAtributo = this.#atributo ` | Atributo: ${this.#atributo.toString()}`;
        return `Habilidad: ${this.#nombre} (Potencia: ${this.#potencia})${infoAtributo}`;
    }
}