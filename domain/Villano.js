
import MetaHumano from "./MetaHumano.js";

export default class Villano extends MetaHumano {

    #planMalvado;

    constructor(id, nombre, poder, debilidad, personalidad, estadisticas, planMalvado) {
       super(id, nombre, poder, debilidad, personalidad, estadisticas);
       this.#planMalvado = planMalvado;
        this._planMalvado = planMalvado;
    }


    get planMalvado() {
        return this.#planMalvado;
    }

    set planMalvado(value) {
        this.#planMalvado = value;
    }

    toString() {

        let textoAtributos = "";

        for (let i = 0; i < this.atributos.length; i++) {
            if (i > 0) {
                textoAtributos += ", ";
            }
            textoAtributos += this.atributos[i].toString();
        }

        if (textoAtributos === "") {
            textoAtributos = "Ninguno";
        }


// cuidado plan malvado con habilidad de metahumano
        return `Villano: ${this.nombre} (${this.personalidad})
                Poder principal: ${this.poder}
                Debilidad: ${this.debilidad}
                Plan malvado: ${this.planMalvado}
                Atributos: ${textoAtributos}`;

    }
}



















