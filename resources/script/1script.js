function verificarIdade() {
    try {
        let idade = Number(prompt("Digite sua idade:"));

        if (idade < 18) {
            throw new Error("Você é menor de idade!");
        }

        console.log("Maior de idade");

    } catch (erro) {
        console.log(erro.message);
    }
}

verificarIdade();