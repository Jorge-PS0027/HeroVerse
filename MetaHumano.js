export default class MetaHumano {

    #id;
    #nombre;
    #poder;
    #debilidad;
    #personalidad;
    #atributos = [];
    #habilidadesAprendidas = [];
    #habilidadesEquipadas = [];


    constructor(id, nombre, poder, debilidad, personalidad, atributos = [], habilidadesAprendidas = [], habilidadesEquipadas = []) {
        this.#id = id;
        this.#nombre = nombre;
        this.#poder = poder;
        this.#debilidad = debilidad;
        this.#personalidad = personalidad;
        this.#atributos = atributos;
        this.#habilidadesAprendidas = habilidadesAprendidas;
        this.#habilidadesEquipadas = habilidadesEquipadas;
        this._atributos = atributos;
        this._habilidadesAprendidas = habilidadesAprendidas;
        this._habilidadesEquipadas = habilidadesEquipadas;
    }

    get id() {
        return this.#id;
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

    get atributos() {
        return this.#atributos;
    }

    set atributos(value) {
        this.#atributos = value;
    }

    get habilidadesAprendidas() {
        return this.#habilidadesAprendidas;
    }

    set habilidadesAprendidas(value) {
        this.#habilidadesAprendidas = value;
    }

    get habilidadesEquipadas() {
        return this.#habilidadesEquipadas;
    }

    set habilidadesEquipadas(value) {
        this.#habilidadesEquipadas = value;
    }

    set personalidad(value) {
        this.#personalidad = value;
    }

    entrenar(atributo){
        const numero = Math.floor(Math.random() * 10) + 1;
        for (let i = 0; i < this.#atributos.length; ++i) {
            if (this.#atributos[i].nombre === atributo.nombre) {
                this.#atributos[i].aumentar(numero)
                return true;
            }
        }
        return false;
    }

    aprenderHabilidad(habilidad) {

        if (habilidad.nombre === undefined) {
            return false;
        }

        for (let i = 0; i < this.#habilidadesAprendidas.length; i++) {
            if (this.#habilidadesAprendidas[i].nombre === habilidad.nombre) {
                console.log('habilidad ya existente');
                return false;

            }
        }
        this.#habilidadesAprendidas.push(habilidad);
        return true;
    }


    equiparHabilidad(habilidad) {
        if (habilidad.nombre === undefined) {
            return false;
        }

        for (let i = 0; i < this.#habilidadesAprendidas.length; i++) {
            if (this.#habilidadesAprendidas[i].nombre === habilidad.nombre) {
                for (let j = 0; j < this.#habilidadesEquipadas.length; j++) {
                    if (this.#habilidadesEquipadas[j].nombre === habilidad.nombre) {
                        return false;
                    }
                }
                this.#habilidadesEquipadas.push(habilidad);
                return true;
            }
        }

        return false;
    }
}

