// 7. Filtrar estudiantes aprobados:
//    ○ Función aprobados(listaEstudiantes)
//      que reciba un array de objetos (cada uno
//      con nombre y nota) y devuelva un nuevo
//      array con los que tengan nota >= 60.

let estudiantes = [
  {
    nombre: "Juan Pérez",
    notas: [4.5, 3.8, 4.2, 5.0]
  },
  {
    nombre: "Camilo Rodriguez",
    notas: [1.5, 3, 4.2, 3.0]
  },
  {
    nombre: "Andrés Otriz",
    notas: [4.4, 3.1, 4.2, 4.0]
  },
  {
    nombre: "Felipe Arévalo",
    notas: [2.1, 2, 1.5, 5.0]
  }
];


for (let i = 0; i < estudiantes.length; i++) {

  let notas = estudiantes[i].notas
  let suma = 0
  let nombres = estudiantes[i].nombre

  for (let j = 0; j < notas.length; j++) {

    suma = suma + notas[j]

  }

let promedio = suma / estudiantes[i].notas.length

console.log(promedio)

  if(promedio < 3){

    console.log(`El estudiante reprobó la materia`)

  }else{

    console.log(`El estudiante aprobó la materia`)
  }

}

