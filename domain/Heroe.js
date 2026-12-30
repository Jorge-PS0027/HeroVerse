import MetaHumano from "./MetaHumano.js";
import Especializacion from "./Especializacion.js";



export default class Heroe extends MetaHumano {

    #especializacion = null
    constructor(id, nombre, poder, debilidad, personalidad, atributos, habilidades) {
        super(id, nombre, poder, debilidad, personalidad, atributos, habilidades);

    }


    get especializacion() {
        return this.#especializacion;
    }

    set especializacion(value) {
        this.#especializacion = value;
    }

    desbloquearRama(rama){
       if (this.especializacion !== null) return false;
       if (!(rama instanceof Especializacion))  return false;

       this.especializacion = rama;
       return true;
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

        return `Héroe: ${this.nombre} (${this.personalidad})
                Poder principal: ${this.poder}
                Debilidad: ${this.debilidad}
                Atributos: ${textoAtributos}`;
    }

}

