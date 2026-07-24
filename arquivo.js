function raffle() {
    const min = parseInt(document.getElementById("min").value);
    const max = parseInt(document.getElementById("max").value);
    const resultElement = document.getElementById("result");

    // Validação básica caso os campos estejam vazios ou incorretos
    if (isNaN(min) || isNaN(max) || min >= max) {
        resultElement.innerText = "Erro nos valores";
        return;
    }

    // Desativa o botão aqui (opcional) para evitar múltiplos cliques na animação

    // 1. Inicia o intervalo de troca rápida de números (a cada 50 milissegundos)
    const intervalId = setInterval(() => {
        const randomShow = Math.floor(Math.random() * (max - min + 1)) + min;
        resultElement.innerText = randomShow;
    }, 50);

    // 2. Define um tempo (ex: 2000ms = 2 segundos) para parar a animação e mostrar o real
    setTimeout(() => {
        clearInterval(intervalId); // Para o efeito de roleta

        // Calcula e exibe o resultado definitivo do sorteio
        const finalResult = Math.floor(Math.random() * (max - min + 1)) + min;
        resultElement.innerText = finalResult;
        
        // Reativa o botão aqui se tiver desativado
    }, 2000); 
}