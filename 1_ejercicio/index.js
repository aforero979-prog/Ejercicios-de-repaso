// 1. Sumar elementos de un array:
//   ○ Crea una función sumarArray(array)
//     que reciba un array de números y devuelva
//     la suma.
//   ○ Ejemplo: sumarArray([1, 2, 3]) → 6.


let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9]

function sumatoria(numeros) {
    
    let suma = 0

    for (let i = 0; i < numeros.length; i++) {

        suma = suma + numeros[i]

    }

    console.log(suma)
    return suma
    
}

sumatoria(numeros)




