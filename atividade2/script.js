// Atividade 2 - só para a página não recarregar ao clicar em "Enviar"
// (o foco desta atividade é o HTML do formulário)

document.getElementById("formulario").addEventListener("submit", function (evento) {
    evento.preventDefault();
    document.getElementById("enviado").textContent = "Formulário enviado! ✅";
});
