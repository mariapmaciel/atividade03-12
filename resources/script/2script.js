function dividir() {
    try {
        let num1 = Number(prompt("Digite o primeiro número:"));
        let num2 = Number(prompt("Digite o segundo número:"));

        if (numero2 === 0) {
            throw new Error("Não é possível dividir por zero!");
        }

        let resultado = num1 / num2;

        console.log("Resultado da divisão: " + resultado);

    } catch (erro) {
        console.log(erro.message);
    }
}

dividir();