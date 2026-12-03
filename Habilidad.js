import Atributo from "./Atributo.js";

export default class Habilidad {
    #nombre;
    #potencia;
    #atributos = [];

    constructor(nombre, potencia, atributos = []) {
        this.#nombre = nombre;
        this.#potencia = potencia;
        this.#atributos = atributos;
    }

    get nombre() {
        return this.#nombre;
    }

    get potencia() {
        return this.#potencia;
    }

    get atributos() {
        return this.#atributos;
    }

    activar() {
        return `${this.#nombre} activada con potencia ${this.#potencia}`;
    }

    toString() {
        let textoAtributos = "";

        if (this.#atributos.length > 0) {
            for (let i = 0; i < this.#atributos.length; i++) {
                const atributo = this.#atributos[i];
                const nombreAtributo = typeof atributo === "string" ? atributo : atributo.nombre;
                textoAtributos += `\n  - ${nombreAtributo}`;
            }
        } else {
            textoAtributos = "\n  Ninguno";
        }

        return `Habilidad: ${this.#nombre} (Potencia: ${this.#potencia})
Atributos:${textoAtributos}`;
    }
}