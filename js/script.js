const form = document.querySelector(".form__box.register form");
const nome = document.getElementById("nome")
const email = document.getElementById("email");
const senha = document.getElementById("senha");
const confirmacaoSenha = document.getElementById("confirmacaoSenha");
const idade = document.getElementById("idade");
const cpf = document.getElementById("cpf");

// Função utilitária para criar spans de erro
const criarSpanErro = (id) => {
    const span = document.createElement("span");
    span.id = id;
    span.style.color = "red";
    span.style.fontSize = "8px";
    span.style.display = "block";
    return span;
};

const nomeErroSpan = criarSpanErro("erro-nome-dinamico");
const emailErroSpan = criarSpanErro("erro-email-dinamico");
const senhaErroSpan = criarSpanErro("erro-senha-dinamico");
const confSenhaErroSpan = criarSpanErro("erro-cSenha-dinamico");
const cpfErroSpan = criarSpanErro("erro-cpf-dinamico");

// --- VALIDAÇÃO NOME ---
nome.addEventListener("input", () => {
    if (nome.value.trim().length < 3) {
        nomeErroSpan.textContent = "Tamanho invalido de nome";
        nome.after(nomeErroSpan);
    } else {
        nomeErroSpan.remove();
    }
});

// --- VALIDAÇÃO EMAIL ---
email.addEventListener("input", () => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value)) {
        emailErroSpan.textContent = "Email inválido, formato esperado: xxxxx@xxx.xx";
        email.after(emailErroSpan);
    } else {
        emailErroSpan.remove();
    }
});

// --- VALIDAÇÃO SENHA ---
senha.addEventListener("input", () => {
    let mensagens = [];
    if (!/[A-Z]/.test(senha.value)) mensagens.push("uma letra maiúscula");
    if (!/[0-9]/.test(senha.value)) mensagens.push("um número");
    if (!/[!@#$%&*?]/.test(senha.value)) mensagens.push("um caractere especial");
    if (senha.value.length < 10) mensagens.push("no mínimo 10 caracteres");

    if (mensagens.length > 0) {
        senhaErroSpan.textContent = "Precisa de: " + mensagens.join(", ");
        senha.after(senhaErroSpan);
    } else {
        senhaErroSpan.remove();
    }
});

// --- VALIDAÇÃO CONFIRMAÇÃO SENHA ---
confirmacaoSenha.addEventListener("input", () => {
    if (senha.value !== confirmacaoSenha.value) {
        confSenhaErroSpan.textContent = "Os campos de senha devem ser iguais";
        confirmacaoSenha.after(confSenhaErroSpan);
    } else {
        confSenhaErroSpan.remove();
    }
});


// --- VALIDAÇÃO CPF ---
cpf.addEventListener("input", () => {
    const cpfPattern = /^(\d{11}|\d{3}\.\d{3}\.\d{3}-\d{2})$/;
    if (!cpfPattern.test(cpf.value) || cpf.value.length > 14) {
        cpfErroSpan.textContent = "Formato de CPF inválido (000.000.000-00)";
        cpf.after(cpfErroSpan);
    } else {
        cpfErroSpan.remove();
    }
});


// --- VALIDAÇÃO SUBMIT ---
form.addEventListener("submit", (e) => {
    // Verifica se existe algum span de erro pendente no formulário
    const errosAtivos = form.querySelectorAll("span[id*='erro']");

    if (errosAtivos.length > 0) {
        e.preventDefault(); // Impede o envio
        alert("Todos os campos devem ser preenchidos corretamente");
    } else if (idade.value < 18) {
        e.preventDefault(); 
        alert("Menor de idade não é permitido");
    } else {
        alert("Formulário enviado com sucesso!");
    }
});

