// 6. Calcular promedio de notas:
//    ○ Función promedioNotas(estudiante) que
//      reciba un objeto estudiante con propiedad
//      notas (array) y devuelva el promedio.
//    ○ Ejemplo:
//      promedioNotas({ nombre: "Ana",
//      notas: [80, 90, 70] }) → 80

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

for (let i = 0 ; i < estudiantes.length ; i++) {

  let notas = estudiantes[i].notas
  let suma = 0

  for (let j = 0; j < notas.length; j++) {
    
    suma = suma + notas[j]
    
  }

  console.log(`El estudiante ${estudiantes[i].nombre} sacó en promedio del semestre ${suma / estudiantes[i].notas.length}`)

}
