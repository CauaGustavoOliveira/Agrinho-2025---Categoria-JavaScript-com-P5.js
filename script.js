// O computador escolhe um número aleatório entre 1 e 100
const numeroSecreto = Math.floor(Math.random() * 100) + 1;
let tentativas = 0;

// Função chamada quando o jogador clica no botão "Verificar"
function verificarPalpite() {
    // Pega o valor digitado pelo jogador
    const palpite = document.getElementById("palpite").value;
    const mensagemElemento = document.getElementById("mensagem");

    // Valida se o palpite é um número válido
    if (palpite === "" || isNaN(palpite) || palpite < 1 || palpite > 100) {
        mensagemElemento.textContent = "Por favor, digite um número válido entre 1 e 100.";
        mensagemElemento.style.color = "red";
        return;
    }

    // Incrementa a contagem de tentativas
    tentativas++;

    // Compara o palpite com o número secreto
    if (palpite == numeroSecreto) {
        mensagemElemento.textContent = `Parabéns! Você acertou em ${tentativas} tentativas!`;
        mensagemElemento.style.color = "green";
        document.getElementById("palpite").disabled = true; // Desabilita o campo
        document.querySelector("button").disabled = true; // Desabilita o botão
    } else if (palpite < numeroSecreto) {
        mensagemElemento.textContent = "Muito baixo! Tente um número maior.";
        mensagemElemento.style.color = "orange";
    } else {
        mensagemElemento.textContent = "Muito alto! Tente um número menor.";
        mensagemElemento.style.color = "orange";
    }

    // Limpa o campo para a próxima tentativa
    document.getElementById("palpite").value = "";
}