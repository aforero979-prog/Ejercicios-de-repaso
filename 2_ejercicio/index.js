// 2. Encontrar el número mayor:
//    ○ Función numeroMayor(array) que retorne
//      el número más grande de un array.
//    ○ Ejemplo: numeroMayor([5, 2, 9, 1]) →
//      9.

let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9]
let numeros1 = [10 , 20 , 8 , 54 , 6]


function numeroMayor(numeros) {

    let mayor = numeros[0]

    for (let i = 0; i < numeros.length; i++) {

        if (numeros[i] > mayor) {

            mayor = numeros[i]
        }
    }

    return mayor

}


let mayor = numeroMayor(numeros)
console.log(mayor)

mayor = numeroMayor(numeros1)
console.log(mayor)
