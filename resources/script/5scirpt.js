function cadastro() {
    let nome = prompt("Digite seu nome:");
    let email = prompt("Digite seu e-mail:");
    let senha = prompt("Digite sua senha:");

    try {
        if (nome === ""){
            throw new Error("Nome vazio!");
        }

        if (!email.includes("@")){
            throw new Error("E-mail inválido!");
        }

        if (senha.length < 8){
            throw new Error("Senha deve ter 8 caracteres!");
        }

        alert("Cadastro realizado com sucesso!");

    } catch (erro) {
        alert(erro.message);

    } finally {
        alert("Cadastro finalizado!");
    }
}

cadastro();

