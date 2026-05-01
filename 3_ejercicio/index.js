// 3. Contar elementos pares:
//    ○ Función contarPares(array) que cuente
//      cuántos números pares hay.
//    ○ Ejemplo: contarPares([3, 8, 2, 10]) →
//      3.

let numeros = [1, 2, 9, 11, 28, 31, 5, 222, 33]

function encontrarPares (numeros) {

let numerosPares = []

for (let i = 0; i < numeros.length; i++) {

    if (numeros[i] % 2 === 0) {

        numerosPares.push(numeros[i])
    }

}

return numerosPares

}

let pares = encontrarPares(numeros)
console.log(pares)



function divisiblespor3 (numeros) {

let numerosDivPor3 = []

for( let i = 0 ; i < numeros.length ; i++) {

    if(numeros[i] % 3 === 0 ) {

        numerosDivPor3.push(numeros[i])
    }

}

return numerosDivPor3

}

let divipor = divisiblespor3(numeros)
console.log(divipor)
