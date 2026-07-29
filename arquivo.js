function raffle() {
    const min = parseInt(document.getElementById("min").value);
    const max = parseInt(document.getElementById("max").value);
    const resultElement = document.getElementById("result");

    if (isNaN(min) || isNaN(max) || min >= max) {
        resultElement.innerText = "Erro nos valores";
        return;
    }

    const intervalId = setInterval(() => {
        const randomShow = Math.floor(Math.random() * (max - min + 1)) + min;
        resultElement.innerText = randomShow;
    }, 50);

    
    setTimeout(() => {
        clearInterval(intervalId); 

        const finalResult = Math.floor(Math.random() * (max - min + 1)) + min;
        resultElement.innerText = finalResult;
        
    }, 2000); 
}