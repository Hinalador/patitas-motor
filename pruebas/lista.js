const ListaEnlazada = require("../src/ListaEnlazada");

const lista1 = new ListaEnlazada();

lista1.agregarAlFinal("Atención 1");
console.log(lista1.cabeza.dato, lista1.cola.dato, lista1.obtenerTamanio(), lista1.aArreglo());

lista1.agregarAlFinal("Atención 2");
console.log(lista1.cabeza.dato, lista1.cola.dato, lista1.obtenerTamanio(), lista1.aArreglo());

lista1.agregarAlFinal("Atención 3");
console.log(lista1.cabeza.dato, lista1.cola.dato, lista1.obtenerTamanio(), lista1.aArreglo());

const lista2 = new ListaEnlazada();

lista2.agregarAlInicio("Atención 3");
console.log(lista2.cabeza.dato, lista2.cola.dato, lista2.obtenerTamanio(), lista2.aArreglo());

lista2.agregarAlInicio("Atención 2")
console.log(lista2.cabeza.dato, lista2.cola.dato, lista2.obtenerTamanio(), lista2.aArreglo());

lista2.agregarAlInicio("Atención 1")
console.log(lista2.cabeza.dato, lista2.cola.dato, lista2.obtenerTamanio(), lista2.aArreglo());