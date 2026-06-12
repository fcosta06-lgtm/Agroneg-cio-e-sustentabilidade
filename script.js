// Aguarda o documento carregar completamente
document.addEventListener("DOMContentLoaded", function() {
    
    // Seleciona o botão e os cards que queremos destacar
    const botao = document.getElementById("btn-destaque");
    const cardsParaDestacar = document.querySelectorAll(".pilares, .tecnologia");

    // Adiciona o evento de clique ao botão
    botao.addEventListener("click", function() {
        
        // Alterna a classe de destaque em cada card selecionado
        cardsParaDestacar.forEach(card => {
            card.classList.toggle("destaque-ativo");
        });

        // Muda o texto do botão para dar feedback ao usuário
        if (cardsParaDestacar[0].classList.contains("destaque-ativo")) {
            botao.textContent = "Remover Destaque";
            botao.style.backgroundColor = "#c62828"; // Muda para vermelho ao ativar
        } else {
            botao.textContent = "Destacar Pontos Chave";
            botao.style.backgroundColor = "#388e3c"; // Volta para o verde
        }
    });
});