// Atividade 5 - Validação em tempo real (enquanto digita)
// Não tem botão "Enviar": cada tecla já valida o campo.

const campoNome = document.getElementById("nome");
const campoEmail = document.getElementById("email");
const avisoNome = document.getElementById("avisoNome");
const avisoEmail = document.getElementById("avisoEmail");
const barra = document.getElementById("barra");
const statusTexto = document.getElementById("status");

let nomeValido = false;
let emailValido = false;

function marcar(campo, aviso, valido, mensagem) {
    campo.classList.remove("erro", "ok");
    aviso.classList.remove("erro", "ok");

    if (valido) {
        campo.classList.add("ok");      // 4- borda verde quando ficar válido
        aviso.classList.add("ok");
    } else {
        campo.classList.add("erro");
        aviso.classList.add("erro");
    }
    aviso.textContent = mensagem;
}

function atualizarStatus() {
    let certos = 0;
    if (nomeValido) certos++;
    if (emailValido) certos++;

    barra.style.width = (certos / 2) * 100 + "%";

    if (certos === 2) {
        statusTexto.textContent = "🎉 Tudo certo! Formulário válido.";
    } else {
        statusTexto.textContent = certos + " de 2 campos válidos";
    }
}

// 1 e 2- Validar ENQUANTO digita, usando "keyup"
campoNome.addEventListener("keyup", function () {
    const nome = campoNome.value.trim();
    nomeValido = nome.length >= 3;

    // 3- Mensagem de erro em tempo real
    if (nome.length === 0) {
        marcar(campoNome, avisoNome, false, "✖ Digite seu nome");
    } else if (!nomeValido) {
        marcar(campoNome, avisoNome, false, "✖ Faltam " + (3 - nome.length) + " letra(s)");
    } else {
        marcar(campoNome, avisoNome, true, "✔ Nome válido");
    }
    atualizarStatus();
});

campoEmail.addEventListener("keyup", function () {
    const email = campoEmail.value.trim();
    emailValido = email.includes("@");

    if (email.length === 0) {
        marcar(campoEmail, avisoEmail, false, "✖ Digite seu e-mail");
    } else if (!emailValido) {
        marcar(campoEmail, avisoEmail, false, "✖ Está faltando o @");
    } else {
        marcar(campoEmail, avisoEmail, true, "✔ E-mail válido");
    }
    atualizarStatus();
});

atualizarStatus();
