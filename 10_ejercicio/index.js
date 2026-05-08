// Contar propiedades de un objeto:
//   ○ Función contarPropiedades(objeto) que
//     retorne el número de propiedades.
//   ○ Ejemplo: contarPropiedades({ a: 1, b:
//     2 }) → 2.


let fruts = [{ tangerine: 10 }, { apple: 2 }, { watermelon: 5 }, { banana: 8 }]



function counterfruts ( fruts ) {

    let counter = 0

    for (let i = 0; i < fruts.length; i++) {

        counter = fruts.length

        return counter
    }

}

let counter = counterfruts ( fruts )

console.log(counter)