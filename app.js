let numeroSecreto = 0;
let numeroGenerado =0;
let intentos = 0;
let listaNumerosSorteados=[];
let numeroMaximo= 10;

function AsignarTextoElemento(elemento,texto){
    let elemenoHTML = document.querySelector(elemento);
elemenoHTML.innerHTML = texto;
return;
}

function verificarIntento(){
    let numeroDeUsurio = parseInt(document.getElementById('valorUsuario').value);
      if (numeroDeUsurio === numeroSecreto){
      AsignarTextoElemento('p',`Aceraste el número en ${intentos} ${(intentos === 1?'Vez' : 'Veces')}`);
      document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        //el usuario no acertó
        if (numeroSecreto > numeroSecreto){
            AsignarTextoElemento('p','El número secreto es Menor');
         } else {
             AsignarTextoElemento('p','El número secreto es Mayor');

         }
         intentos ++;
         limpiarCaja();
      }
    return;
}

function limpiarCaja() {
     document.querySelector('#valorUsuario').value = '';
}
function generarNumeroSecreto() {
   let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
   console.log(numeroGenerado);
   console.log(listaNumerosSorteados);
   if (listaNumerosSorteados.length == numeroMaximo){
    AsignarTextoElemento('p','Ya se sorearom todos los numeros posibles');

   } else {

        if(listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
         } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function CondicionesIniciales(){
    AsignarTextoElemento('h1','Juego del número Sereto');
    AsignarTextoElemento('p',`Indique un número del 1 al ${numeroMaximo}`)
    numeroSecreto= generarNumeroSecreto();
    intentos =1;
}
function reiniciarJuego(){
//limpia caja
limpiarCaja();
//indicaar mensajes iniciales
CondicionesIniciales();
document.querySelector('#reiniciar').setAttribute('disabled','true');
}

CondicionesIniciales();
 

