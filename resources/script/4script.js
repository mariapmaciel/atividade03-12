function realizarSaque() {
    try {
        let saldo = Number(prompt("Digite seu saldo atual:"));
        let valor = Number(prompt("Digite o valor que deseja sacar:"));

        if (valor <= 0) {
            throw new Error("O valor do saque deve ser positivo!");
        }

        if (valor > saldo) {
            throw new Error("Saldo insuficiente!");
        }

        saldo = saldo - valor;

        console.log("Saque realizado com sucesso!");
        console.log("Saldo restante: R$ " + saldo);

    } catch (erro) {
        console.log(erro.message);
    }
}

realizarSaque();