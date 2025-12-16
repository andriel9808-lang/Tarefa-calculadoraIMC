// Função chamada quando o usuário clica no botão "Calcular"
function calcularIMC() {

    // Captura o valor digitado no input de peso
    let peso = parseFloat(document.getElementById('peso').value);

    // Captura o valor digitado no input de altura
    let altura = parseFloat(document.getElementById('altura').value);

    // Verifica se os valores são válidos
    if (isNaN(peso) || isNaN(altura) || altura <= 0) {
        document.getElementById("resultadoIMC").innerText = "Por favor, preencha os dados corretamente.";
        document.getElementById("classificacaoIMC").innerText = "";
        return;
    }

    // Cálculo do IMC
    let imc = peso / (altura * altura);

    // Exibe o valor do IMC com duas casas decimais
    document.getElementById("resultadoIMC").innerText = "Seu IMC é: " + imc.toFixed(2);

    // Variável que armazenará a classificação
    let classificacao = "";

    // Estrutura condicional para classificar o IMC
    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Peso normal";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else if (imc < 35) {
        classificacao = "Obesidade grau I";
    } else if (imc < 40) {
        classificacao = "Obesidade grau II";
    } else {
        classificacao = "Obesidade grau III";
    }

    // Exibe a classificação no HTML
    document.getElementById("classificacaoIMC").innerText = "Classificação:" + classificacao;

}