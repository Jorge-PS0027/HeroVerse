export default class Especializacion {
    #nombre
    #descripcion
    constructor(nombre, descripcion) {
        this.#nombre = nombre;
        this.#descripcion = descripcion;
    }


    get nombre() {
        return this.#nombre;
    }

    set nombre(value) {
        this.#nombre = value;
    }
    describirRama() {
       return this.#descripcion
    }

}