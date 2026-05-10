
const meses = [
    "null", "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio",
    "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
]

const NUM_MES = document.getElementById("numero");
const RESULTADO = document.getElementById("resultado");


function comprobar (){
    let numMes = Number(NUM_MES.value); 
    if (numMes < 1 || numMes > 12) {
        RESULTADO.innerHTML = `ERROR: Introduce un número del 1 al 12`;
    } else {
        RESULTADO.innerHTML = `el mes ${numMes} se corresponde con el mes ${meses[numMes]}`;

    }

}





