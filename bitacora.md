# Bitácora — Patitas Motor (`v0.1`)

## MiniReto 1: La consulta cero — el repositorio y el nodo

### Metodología de trabajo
- Trabajo guiado paso a paso en JavaScript sobre Node.js sin recibir líneas de código resuelto, construyendo manualmente cada clase y prueba y documentando los conceptos aprendidos.

### 1. Configuración del repositorio `patitas-motor`
- **Prompts utilizados:**
  - *"Ahora quiero empezar con la semana 2 día 1. Por donde debo empezar?"*
  - *"Tengo este error al intentar subir a mi gh"* (`error: src refspec main does not match any`)
- **Cómo se resolvió y qué se aprendió:**
  - Se creó el proyecto independiente `patitas-motor` con las carpetas `src/` y `pruebas/`.
  - Se comprendió que `src refspec main does not match any` ocurre cuando aún no existe un primer commit registrado en Git o la rama inicial no se ha renombrado a `main`, solucionándolo con `git add .`, `git commit`, `git branch -M main` y `git push -u origin main`.

### 2. Construcción de la clase `Nodo` (`src/Nodo.js`)
- **Prompts utilizados:** *"listo empecemos"* → *"Creo que ya"* → *"Listo"*.
- **Cómo se construyó y qué se aprendió:**
  - Se estructuró por primera vez una clase en JavaScript usando `class Nodo` y su método `constructor(dato)`.
  - Se ajustó `this.dato = dato` para conservar el objeto de atención recibido por parámetro, manteniendo `this.siguiente = null` como estado inicial desconectado, y se exportó la clase directamente con `module.exports = Nodo`.

### 3. Creación y enlace manual de nodos (`pruebas/nodos.js`)
- **Prompts utilizados:**
  - *"como es la estructura de new? Como creo estas constantes nuevas?"*
  - *"Así está bien?"*
  - *"No te entendí muy bien. Como que enlazar los nodos? de que manera, y cual es su sintáxis?"*
- **Cómo se va construyendo y qué se aprendió:**
  - **Importación entre carpetas (`../`):** Se importó la clase con `const Nodo = require("../src/Nodo")`, comprendiendo que `..` sube un nivel desde `pruebas/` hacia la raíz para entrar a `src/`.
  - **Instanciación con `new`:** Se separó en dos pasos claros la creación de los tres objetos literales de Lola (`atencion1`, `atencion2`, `atencion3` con costos `85000`, `40000` y `150000`) y la creación de las tres instancias independientes `nodo1`, `nodo2` y `nodo3` mediante `new Nodo(...)`, descartando intentos como `new Nodo() = {}` (ya que `new` produce un valor y siempre debe ir a la derecha del signo `=`).
  - **Enlace por referencia (`siguiente`) y `cabeza`:** Se comprendió que enlazar nodos en JavaScript consiste simplemente en reasignar la propiedad `siguiente` de un objeto existente para que apunte al siguiente nodo en memoria (`nodo1.siguiente = nodo2` y `nodo2.siguiente = nodo3`, dejando `nodo3.siguiente` en `null` para marcar el fin de la lista) y guardando el punto de entrada en `const cabeza = nodo1`.
  - **Primer recorrido secuencial con `while`:** Sin emplear arreglos ni índices, se inició una referencia auxiliar `let actual = cabeza` y se recorrió con `while (actual !== null)`, imprimiendo `actual.dato` y avanzando con `actual = actual.siguiente` en cada vuelta hasta llegar a `null`.
  - **Segundo recorrido y acceso a propiedades anidadas:** Se reinició `actual = cabeza` (ya que tras el primer ciclo había quedado en `null`) junto con `let costoTotal = 0`. Ante la duda *"Tengo un error en el ciclo, no se que debo encadenar, explícame por favor"*, se aclaró que para leer una propiedad dentro de un objeto anidado se escribe una sola ruta continua con puntos (`actual.dato.costo`), verificando en consola el costo total exacto de `275000`.

### 4. Diagrama de nodos y flechas (historial de Lola)

```text
cabeza
  │
  ▼
┌──────────────────────────────┬───────────┐    ┌──────────────────────────────┬───────────┐    ┌──────────────────────────────┬───────────┐
│ dato:                        │ siguiente │───▶│ dato:                        │ siguiente │───▶│ dato:                        │ siguiente │───▶ null
│  02/02 · Vacunación          │           │    │  15/03 · Control de peso     │           │    │  20/05 · Limpieza dental     │           │
│  Dra. Ríos · $85.000         │  (nodo2)  │    │  Dr. Gómez · $40.000         │  (nodo3)  │    │  Dra. Ríos · $150.000        │  (null)   │
└──────────────────────────────┴───────────┘    └──────────────────────────────┴───────────┘    └──────────────────────────────┴───────────┘
                   nodo1                                           nodo2                                           nodo3
```

### 5. Prueba de enlace perdido (`nodo1.siguiente = null`)
- **Observación del experimento:** *"Solo se imprimió una atención, la primera atención, y también cambió el valor total a el precio de la primera atención (`85000`). Supongo que el `null` interrumpe el ciclo y no permite tener en cuenta los siguientes nodos."*
- **Explicación técnica:**
  ```text
  cabeza ──▶ [ nodo1 | siguiente: null ] ──▶ null      (inalcanzables: [ nodo2 ] ──▶ [ nodo3 ] ──▶ null)
  ```
  Como una lista enlazada solo tiene acceso secuencial empezando desde `cabeza`, al asignar `nodo1.siguiente = null`, en la primera vuelta del `while` se imprime `nodo1.dato` y `actual = actual.siguiente` pasa inmediatamente a valer `null`. Eso hace que la condición `actual !== null` sea falsa, cortando el recorrido en el primer nodo: aunque `nodo2` siga apuntando a `nodo3` en memoria, ya no existe ninguna referencia desde `cabeza` para alcanzarlos. Tras comprobarlo, se restauró `nodo1.siguiente = nodo2`.

---

## MiniReto 2: El historial clínico como lista enlazada

### 1. Comprensión de `cabeza`, `cola` y `tamanio`
- **Prompts utilizados:**
  - *"Aun no se que sería 'Cola' ni 'Tamaño'"*
  - *"Entonces teniendo esto presente, cabeza guarda el valor de el primer nodo -> nodo1, y cola el nodo2. En este momento tamanio tendría un valor de 3. Corrigeme si me equivoco"*
- **Aclaración conceptual:**
  - En una cadena de 3 nodos (`nodo1 -> nodo2 -> nodo3`), `cabeza` es `nodo1`, `tamanio` es `3`, y `cola` es **`nodo3`** (siempre el **último** nodo de toda la lista, no el segundo).
  - En cambio, cuando recién se instancia una `ListaEnlazada` nueva, comienza **vacía**: por lo tanto en el `constructor` sus propiedades arrancan en `cabeza = null`, `cola = null` y `tamanio = 0`.

### 2. Diagramas previos de cambio de referencias (6 casos antes de programar)

#### A) `agregarAlFinal(dato)` — `O(1)`
1. **Lista vacía (`cabeza = null`, `cola = null`, `tamanio = 0`):**
   ```text
   Antes:   cabeza ──▶ null      cola ──▶ null
   Después: cabeza ──▶ [ nuevo | null ] ◀── cola     (tamanio = 1)
   ```
   *Cambian:* `cabeza = nuevo`, `cola = nuevo`, `tamanio` sube a `1`.

2. **Lista con 1 nodo (`[ A | null ]` donde `cabeza` y `cola` apuntan a `A`):**
   ```text
   Antes:   cabeza, cola ──▶ [ A | null ]
   Después: cabeza ──▶ [ A | • ] ──▶ [ nuevo | null ] ◀── cola     (tamanio = 2)
   ```
   *Cambian:* `cola.siguiente = nuevo` (enlaza `A` con `nuevo`), luego `cola = nuevo`, `tamanio` sube a `2` (`cabeza` sigue en `A`).

3. **Lista con varios nodos (`[ A ] -> [ B | null ]`):**
   ```text
   Antes:   cabeza ──▶ [ A ] ──▶ [ B | null ] ◀── cola
   Después: cabeza ──▶ [ A ] ──▶ [ B | • ] ──▶ [ nuevo | null ] ◀── cola
   ```
   *Cambian:* `cola.siguiente = nuevo` (enlaza `B` con `nuevo`), luego `cola = nuevo`, `tamanio++` (`cabeza` no cambia).

#### B) `agregarAlInicio(dato)` — `O(1)`
4. **Lista vacía (`cabeza = null`, `cola = null`, `tamanio = 0`):**
   ```text
   Antes:   cabeza ──▶ null      cola ──▶ null
   Después: cabeza ──▶ [ nuevo | null ] ◀── cola     (tamanio = 1)
   ```
   *Cambian:* `cabeza = nuevo`, `cola = nuevo`, `tamanio` sube a `1`.

5. **Lista con 1 nodo (`[ A | null ]`):**
   ```text
   Antes:   cabeza, cola ──▶ [ A | null ]
   Después: cabeza ──▶ [ nuevo | • ] ──▶ [ A | null ] ◀── cola     (tamanio = 2)
   ```
   *Cambian (orden clave):* primero `nuevo.siguiente = cabeza` (apunta a `A`), luego `cabeza = nuevo`, `tamanio` sube a `2` (`cola` sigue en `A`).

6. **Lista con varios nodos (`[ A ] -> [ B | null ]`):**
   ```text
   Antes:   cabeza ──▶ [ A ] ──▶ [ B | null ] ◀── cola
   Después: cabeza ──▶ [ nuevo | • ] ──▶ [ A ] ──▶ [ B | null ] ◀── cola
   ```
   *Cambian (orden clave):* primero `nuevo.siguiente = cabeza`, luego `cabeza = nuevo`, `tamanio++` (`cola` no cambia).

### 3. Construcción paso a paso de `src/ListaEnlazada.js`
- **Prompts utilizados:** *"Está bien esto?"* → *"listo"* → *"Ok, ahora paso por paso, dime que sigue"* → *"2. Es así como se escribe el metodo?"* → *"listo"* → *"asi?"* → *"como lo hago? revisa lo que llevo"* → *"¿así?"* → *"Así?"* → *"listo"*.
- **Cómo se va construyendo y qué se aprendió:**
  - **Importación de `Nodo` y `constructor`:** Se guardó la clase importada en `const Nodo = require("./Nodo")` para poder instanciar nodos desde los métodos de la lista. En el `constructor()`, se inicializaron `this.cabeza = null`, `this.cola = null` y `this.tamanio = 0` (eliminando el `;` sobrante tras la llave del bloque), exportando la clase con `module.exports = ListaEnlazada`.
  - **Primer método de instancia (`estaVacia`):** Se declaró dentro de `class ListaEnlazada` sin la palabra `function`, evaluando explícitamente `if (this.tamanio === 0)` para retornar `true` o `false`, aclarando además que `return` es una palabra reservada de JavaScript y no una función (por lo que el valor devuelto se escribe sin paréntesis alrededor).
  - **Método `obtenerTamanio`:** Se diferenció el tipo de retorno respecto a `estaVacia`: en lugar de usar un `if / else` para devolver un booleano, se retornó directamente el valor numérico de la propiedad `this.tamanio` (`return this.tamanio;`).
  - **Método `agregarAlFinal(dato)` (`O(1)`):** Se corrigió `Nodo.dato` por `const nuevoNodo = new Nodo(dato)` y se afianzaron tres reglas de JavaScript: 1) la propiedad a modificar siempre va a la izquierda del `=` (`this.cabeza = nuevoNodo` y `this.cola = nuevoNodo` en lista vacía); 2) el acceso con puntos se encadena de afuera hacia adentro (`this.cola.siguiente = nuevoNodo` en lugar de `siguiente.this.cola`, seguido de `this.cola = nuevoNodo` sin usar ciclos); y 3) se quitó `return` antes de `this.tamanio++` porque el método modifica las propiedades de la instancia sin retornar un valor.
  - **Método `agregarAlInicio(dato)` (`O(1)`):** Se resolvió primero un error clásico de enlace (`this.cabeza.siguiente = nuevoNodo`, que rompía la referencia hacia el segundo nodo y perdía el resto de la cadena) cambiándolo por `nuevoNodo.siguiente = this.cabeza` seguido de `this.cabeza = nuevoNodo`. Además, se reforzó la diferencia entre propiedades de instancia con `this.` (`this.cabeza`, `this.cola`, `this.tamanio`) y constantes locales del método sin `this.` (`nuevoNodo`), verificando que `cabeza`, nodos intermedios, `cola` y `tamanio` quedan consistentes sin usar ciclos.
  - **Método `aArreglo()` (`O(n)`):** Se corrigió `datos.push = actual.dato` por la invocación del método de arreglo `datos.push(actual.dato)`, recorriendo desde `this.cabeza` con `while (actual !== null)`, avanzando con `actual = actual.siguiente` y retornando el arreglo `datos` con todos los elementos en orden.
  - **Método `recorrer(callback)` (`O(n)`):** Se implementó el recorrido recibiendo una función `callback` por parámetro e invocando `callback(actual.dato)` en cada nodo. Durante la depuración se corrigió el avance `actual = actual.siguiente` asegurándose de ubicarlo **adentro** de las llaves del `while` (y sin `return` innecesario), evitando ciclos infinitos sobre `cabeza`.

### 4. Complejidad Big O de los métodos de `ListaEnlazada`

| Método | Complejidad Temporal | Complejidad Espacial | Justificación en código |
| :--- | :---: | :---: | :--- |
| `estaVacia()` | `O(1)` | `O(1)` | Evalúa directamente `this.tamanio === 0` sin recorrer nodos. |
| `obtenerTamanio()` | `O(1)` | `O(1)` | Retorna directamente la propiedad `this.tamanio`. |
| `agregarAlFinal(dato)` | `O(1)` | `O(1)` | Usa la referencia directa `this.cola` para enlazar el nuevo nodo al final sin ciclos. |
| `agregarAlInicio(dato)` | `O(1)` | `O(1)` | Apunta `nuevoNodo.siguiente = this.cabeza` y actualiza `this.cabeza` en pasos constantes sin ciclos. |
| `recorrer(callback)` | `O(n)` | `O(1)` | El ciclo `while (actual !== null)` visita una vez cada uno de los `n` nodos usando solo la variable `actual`. |
| `aArreglo()` | `O(n)` | `O(n)` | Recorre los `n` nodos y construye un arreglo nuevo `datos` proporcional a `n`. |

### 5. Verificación de los 6 casos en `pruebas/lista.js`
- **Prompts utilizados:** *"listo?"* → *"listo"*.
- **Cómo se verificó y qué se aprendió:**
  - Se reforzó que en JavaScript escribir `lista1.aArreglo` sin paréntesis entrega la referencia a la función (`[Function: aArreglo]`), corrigiéndolo a `lista1.aArreglo()`.
  - Se probaron los 6 casos completos (`lista1` con `agregarAlFinal` y `lista2` con `agregarAlInicio` sobre lista vacía, 1 nodo y varios nodos), comprobando en consola que tras el primer nodo `cabeza` y `cola` apuntan al mismo elemento, `tamanio` sube `1 -> 2 -> 3` y `aArreglo()` devuelve siempre `[ 'Atención 1', 'Atención 2', 'Atención 3' ]`.

---

## MiniReto 5: La sala de espera — una cola de turnos (`src/Cola.js`)

### 1. Diagrama previo de referencias (`frente` y `final` — orden FIFO)
Evolución al encolar en orden a **Lola**, **Toby** y **Mía**, y luego **desencolar una vez**:

```text
1) Tras encolar("Lola"), encolar("Toby") y encolar("Mía"):
   frente                                       final
     │                                            │
     ▼                                            ▼
   [ Lola | • ] ──────▶ [ Toby | • ] ──────▶ [ Mía | null ]      (tamanio = 3)

2) Tras desencolar() una vez (sale "Lola", la primera en llegar):
   frente                    final
     │                         │
     ▼                         ▼
   [ Toby | • ] ──────▶ [ Mía | null ]                           (tamanio = 2)
```
