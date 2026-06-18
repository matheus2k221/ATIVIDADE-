// Lógica do Exercício 1 - Saudação
function saudar() {
    let nome = document.getElementById("nomeUsuario").value;
    if (nome.trim() === "") {
        document.getElementById("resultado1").innerText = "Por favor, digite um nome.";
    } else {
        document.getElementById("resultado1").innerText = `Olá, ${nome}! Seja bem-vindo.`;
    }
}

// Lógica do Exercício 2 - Soma
function somar() {
    let n1 = Number(document.getElementById("num1").value);
    let n2 = Number(document.getElementById("num2").value);
    let total = n1 + n2;
    document.getElementById("resultado2").innerText = "Resultado: " + total;
}

// Lógica do Exercício 3 - Maioridade
function verificarIdade() {
    let idValue = document.getElementById("idadeUsuario").value;
    if (idValue === "") return; 
    
    let idade = Number(idValue);
    let mensagem = (idade >= 18) ? "Maior de idade" : "Menor de idade";
    document.getElementById("resultado3").innerText = mensagem;
}

// Lógica do Exercício 4 - Notas
function verificarNota() {
    let notaValue = document.getElementById("notaAluno").value;
    if (notaValue === "") return; 

    let nota = Number(notaValue);
    let status = "";

    if (nota >= 7) {
        status = "Aprovado";
    } else if (nota >= 5) {
        status = "Recuperação";
    } else {
        status = "Reprovado";
    }

    document.getElementById("resultado4").innerText = status;
}