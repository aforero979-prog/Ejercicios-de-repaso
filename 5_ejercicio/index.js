// 5. Buscar un elemento:
//    ○ Función buscarElemento(array,
//      elemento) que devuelva true si el
//      elemento existe.
//    ○ Ejemplo: buscarElemento(["rojo",
//      "azul"], "azul") → true.

let data = ["azul" , "negro" , "rojo" , "blanco" , "cafe" , "morado"];

let color = "amarillo"; 

for(let i = 0 ; i < data.length ; i++) {

    if(color === data[i]) {
        console.log("TRUE")
    }else{
        console.log("FALSE")
    }
    
};