
// elementos que necesitamos referenciar para mostrar el comportamiento
const numeroEntrada = document.getElementById('numero');
const intentosDiv = document.getElementById('intentosDiv');
const mensajeDiv = document.getElementById('mensaje');




// creamos el numero random que sera el numero magico
let numeroMagico = Math.floor(Math.random() * 100) + 1;
// math.random -> crea un numero aleatorio entre 0 y 1 (excluido)= 0 -> 0.999999
// * 100 -> multiplica el decimal para mover la coma, el rango quedaria entre 0 y 99.99999...
//math.floor() redondea hacia abajo al numero entero as cercano eliminando los decimales, -> 0.99
//+1 -> como el rango quedo en 0-99 con ´1 el rango queda entre 1 y 100


// se define que el usuario tendra 3 intentos para adivinar el numero numeroMagico.
let numeroIntentos = 3;

// agregar un parrafo que indique el numero de intentos
    // se crea el elemento parrafo
let nroIntentos = document.createElement('p'); 

    //se crea el contenido del elemento parrafo concatenando la variable numero de intentos
nroIntentos.textContent = 'tienes ' + numeroIntentos + ' intentos';
    //se agrega el parrafo como hijo del elemento "intentosDiv"
intentosDiv.appendChild(nroIntentos);

    //usando innerHTML NO ME SALIO
// intentosDiv.innerHTML += `<p> tienes ${numeroIntentos} intentos</p>`; 
//*** no pude llamar el elemento por defecto  usando inner html */


console.log('numero magico: ' + numeroMagico)

function adivinar() { 
    
    //transformar a number ya que .value trae siempre un string
    //y numeroMagico es number
    let intento = Number(numeroEntrada.value);
    // let intento = numeroEntrada.value;

    if (intento === 0) {
        mensajeDiv.textContent = " Debes ingresa un numero"
        numeroIntentos = numeroIntentos;
        // console.log('sin ingresar numero, intentos restantes: '+numeroIntentos)
        return;
    };

    numeroIntentos = numeroIntentos - 1;
    // console.log(' intento: ' + typeof intento +' '+ intento); //para verificar tipo de dato
    
    if (intento === numeroMagico) {

        // numeroIntentos = 0;
        mensajeDiv.textContent = "ganaste...!!!";

        return ;
    };
    
        //se agrega bloqueo al llegar a 0
    if (numeroIntentos === 0 || numeroIntentos < 0) { 

        mensajeDiv.textContent = "perdiste...!!! el numero Magico era " + numeroMagico;
        intentosDiv.textContent = "no quedan intentos , debes reiniciar el juego";
        return;
    };
    
    if (intento < numeroMagico) {
        mensajeDiv.textContent = "el numero magico es mayor";
        
    }
    else { 
        mensajeDiv.textContent = "el numero magico es menor";
    };

    // console.log("cantidad de intentos: "+numeroIntentos)
    intentosDiv.textContent = "te quedan ... " + numeroIntentos + " intentos";
    numeroEntrada.value = "";


};

function reiniciar() { 
    numeroMagico = Math.floor(Math.random() * 100) + 1;
    console.log('Nuevo numero magico: ' + numeroMagico)
    numeroIntentos=3;
    console.log('cantidad de intentos '+numeroIntentos)
    
    mensajeDiv.textContent = "";
    intentosDiv.textContent = nroIntentos.textContent;   
    numeroEntrada.value = "";
  
    
};
