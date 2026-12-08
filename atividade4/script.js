// Atividade 4 - Validação ao clicar em "Enviar"

const formulario = document.getElementById("formulario");
const campoNome = document.getElementById("nome");
const campoEmail = document.getElementById("email");
const avisoNome = document.getElementById("avisoNome");
const avisoEmail = document.getElementById("avisoEmail");
const sucesso = document.getElementById("sucesso");

// Marca o campo como certo ou errado usando as classes .ok e .erro
function marcar(campo, aviso, valido, mensagem) {
    campo.classList.remove("erro", "ok");
    aviso.classList.remove("erro", "ok");

    if (valido) {
        campo.classList.add("ok");
        aviso.classList.add("ok");
    } else {
        campo.classList.add("erro");
        aviso.classList.add("erro");
    }
    aviso.textContent = mensagem;
}

// 4- Validar ao clicar em "Enviar"
formulario.addEventListener("submit", function (evento) {
    // Dica: preventDefault() impede a página de recarregar
    evento.preventDefault();

    const nome = campoNome.value.trim();
    const email = campoEmail.value.trim();

    // 1- Nome: mínimo 3 letras
    const nomeValido = nome.length >= 3;
    if (nomeValido) {
        marcar(campoNome, avisoNome, true, "✔ Nome válido");
    } else {
        marcar(campoNome, avisoNome, false, "✖ O nome precisa ter no mínimo 3 letras");
    }

    // 2- Email: precisa ter @
    const emailValido = email.includes("@");
    if (emailValido) {
        marcar(campoEmail, avisoEmail, true, "✔ E-mail válido");
    } else {
        marcar(campoEmail, avisoEmail, false, "✖ O e-mail precisa ter @");
    }

    // 5- Mensagem de sucesso (só se os dois estiverem certos)
    if (nomeValido && emailValido) {
        sucesso.textContent = "🎉 Cadastro enviado com sucesso, " + nome + "!";
        sucesso.style.display = "block";
    } else {
        sucesso.style.display = "none";
    }
});
