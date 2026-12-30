const inputAltura = document.querySelector(".altura-input")
const inputPeso = document.querySelector(".peso-input")
const btnEnviar = document.querySelector("#btn-enviar")
const btnLimpar = document.querySelector("#btn-limpar")
const imcResultado = document.querySelector(".imc-final")
const escala = document.querySelector(".escala")

function calcularImc(){
    const altura = Number(inputAltura.value) / 100
    const peso = Number(inputPeso.value)
    const resultado = peso / (altura * altura)

    escala.classList.add("ativa")
    imcResultado.classList.add("visivel")
    imcResultado.textContent = resultado.toFixed(1).replace(".", ",")
}

function limparResultado() {
  imcResultado.textContent = "--,-";
  imcResultado.classList.remove("visivel");
  escala.classList.remove("ativa")
}

function limparTudo() {
  inputAltura.value = "";
  inputPeso.value = "";
  inputAltura.style.borderColor = "";
  inputPeso.style.borderColor = "";
  limparResultado();
}

btnEnviar.addEventListener("click", calcularImc)
btnLimpar.addEventListener("click", limparTudo);

