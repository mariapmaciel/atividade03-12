function login() {
    try {
        let usuario = prompt("Digite seu usuário:");
        let senha = prompt("Digite sua senha:");

        if (usuario === "") {
            throw new Error("O usuário não pode estar vazio!");
        }

        if (senha.length < 6) {
            throw new Error("A senha deve ter pelo menos 6 caracteres!");
        }

        console.log("Login realizado!");

    } catch (erro) {
        console.log(erro.message);

    } finally {
        console.log("Verificação de login finalizada.");
    }
}

login();