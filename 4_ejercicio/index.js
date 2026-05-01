// 4. Invertir un array:
//    ○ Función invertirArray(array) que
//      retorne un nuevo array invertido.
//    ○ Ejemplo: invertirArray(["a", "b",
//      "c"]) → ["c", "b", "a"].

let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9]


function invertirlista(numeros) {

    let invertido = []

    for (let i = numeros.length - 1; i >= 0; i--) {

        invertido.push(numeros[i])

    }

    return invertido

}

let invert = invertirlista(numeros)
console.log(invert)