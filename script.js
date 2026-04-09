let peso = document.getElementById("peso");
let altura = document.getElementById("altura");
let botaoCalcular = document.getElementById("calcular");
let resultado = document.getElementById("resultado");
let valorIMC = document.getElementById("valor-imc");
let classificacao = document.getElementById("classificacao");
let apagarValores = document.getElementById("apagar");
let espaçoInput = document.querySelectorAll(".campo input");

botaoCalcular.addEventListener('click', calcularIMC);

document.addEventListener('keydown', (evento) =>{
    if (evento.key === 'Enter'){
    botaoCalcular.click();
    }
});

function calcularIMC() {
    let pesoValor = parseFloat(peso.value);
    let alturaValor = parseFloat(altura.value);

    if (!pesoValor || pesoValor <= 0) {
        alert("Digite um Peso válido");
        peso.focus();
        return;
    }

    if (!alturaValor || alturaValor <= 0) {
        alert("Digite uma Altura válida");
        altura.focus();
        return;
    }

    let imc = pesoValor / (alturaValor * alturaValor);

    valorIMC.textContent = imc.toFixed(1);

    let classe = "";
    let texto = "";

    if (imc < 18.5){
        classe = "abaixo";
        texto = "Abaixo do Peso"; 
    } else if (imc < 25){
        classe = "normal";
        texto = "Peso Normal";
    } else if (imc < 30){
        classe = "sobrepeso";
        texto = "SobrePeso";
    } else {
        classe = "obesidade";
        texto = "Obesidade";   
    }

    classificacao.textContent = texto;

    resultado.className = `resultado ${classe}`;
    resultado.classList.remove("oculto");

}

apagarValores.addEventListener('click', () =>{
    peso.value = "";
    altura.value = "";
    resultado.classList.add("oculto");
});


