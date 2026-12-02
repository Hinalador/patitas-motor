const Nodo = require("./Nodo");

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    estaVacia() {
        if (this.tamanio === 0) {
            return true;
        } else {
            return false;
        }
    }

    obtenerTamanio() {
        return this.tamanio;
    }

    agregarAlFinal(dato) {
        const nuevoNodo = new Nodo(dato);
        if (this.cabeza === null) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {
            this.cola.siguiente = nuevoNodo;
            this.cola = nuevoNodo;
        }

        this.tamanio++
    }
}



module.exports = ListaEnlazada;