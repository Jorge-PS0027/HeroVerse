import Heroe from "./Heroe.js";
import Estadisticas from "./Estadisticas.js";

export default function HeroeCopia (id, nombre, poder, debilidad, personalidad, estadisticas, tara) {
    const statsClonadas = new Estadisticas(
        estadisticas._vida,
        estadisticas._dano,
        estadisticas._tipo,
        estadisticas._fuerza,
        estadisticas._velocidad,
        estadisticas._inteligencia
    );



    Heroe.call(this, id, nombre, poder, debilidad, personalidad, statsClonadas);
    this.tara = tara;

    this.estadisticasReales();

}

HeroeCopia.prototype = Object.create(Heroe.prototype);
HeroeCopia.prototype.constructor = HeroeCopia;

HeroeCopia.prototype.estadisticasReales = function () {
    this._estadisticas._dano -= 30;
    this._estadisticas._fuerza -=30;
    this._estadisticas._inteligencia -= 30;
    this._estadisticas._velocidad -= 30 ;
    this._estadisticas._vida -= 30;

};

HeroeCopia.prototype.toString = function () {
    return `Nombre heroe: ${this._nombre} (copia barata)
            Tara: ${this.tara}`;
}
