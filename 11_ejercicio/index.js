// Calcular área y perímetro de un rectángulo:

//   ○ Función calcularRectangulo(ancho,
//     alto) que retorne un objeto con area y
//     perimetro.
//   ○ Ejemplo: calcularRectangulo(3, 4) → {
//     area: 12, perimetro: 14 }.


let base = 10
let altura = 5

function calculaRectangulo ( base, altura) { 

    let arearectangulo = (base * altura)

    let perimetro = ((base + altura) * 2) 


    return {arearectangulo, perimetro}
}

const resultado = calculaRectangulo (base, altura) 

console.log(resultado)