// 8. Agregar propiedad a objeto:

//    ○ Función agregarPropiedad(objeto,
//      clave, valor) que añada una nueva
//      propiedad a un objeto.
//    ○ Ejemplo:
//      agregarPropiedad({ nombre: "Luis"
//      }, "edad", 25) → { nombre: "Luis",
//      edad: 25 }


let estudiantes = [

    {
        nombre: "Juan Pérez",
        notafinal: 4.5
    },
    {
        nombre: "Felipe Suárez",
        notafinal: 2.1
    },
    {
        nombre: "Juan Camilo Duarte",
        notafinal: 3.3
    }
]

let estudiantenuevo = prompt("Nombre del estudiante:")
let nota = Number(prompt("Nota final del estudiante:"))

let nuevapersona = {estudiantenuevo, nota}

estudiantes.push(nuevapersona)

console.log(estudiantes)
