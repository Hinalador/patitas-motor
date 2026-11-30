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
