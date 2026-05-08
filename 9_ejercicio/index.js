// Combinar dos objetos:

//   ○ Función combinarObjetos(objeto1,
//     objeto2) que una sus propiedades.
//   ○ Ejemplo:
//     combinarObjetos({ a: 1 }, { b: 2 })
//     → { a: 1, b: 2 }

let group1 = [
    { a: 1 }
]

let group2 = [
    { b: 2 }
]

// console.log( group1 )
// console.log( group2 )

for (let i = 0; i < group1.length; i++) {
    const element1 = group1[i];
    
}

for (let j = 0; j < group2.length; j++) {
    const element2 = group2[j];
    
}

function combinegroups ( group1, group2 ) {

    let groups = { group1, group2 }
   
    return [groups]

}


let result = combinegroups( group1, group2 )
console.log(result)