// Atividade 3 - só para a página não recarregar ao clicar em "Enviar"
// (o foco desta atividade é o CSS do formulário)

document.getElementById("formulario").addEventListener("submit", function (evento) {
    evento.preventDefault();
    document.getElementById("enviado").textContent = "Mensagem enviada! ✅";
});
