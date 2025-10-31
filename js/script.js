// Espera o documento HTML ser completamente carregado antes de executar o script
document.addEventListener('DOMContentLoaded', function() {

    // Seleciona o botão pelo seu ID
    const botao = document.getElementById('meuBotao');

    // Seleciona o elemento de alerta pelo seu ID
    const alerta = document.getElementById('mensagemAlerta');

    // Adiciona um "ouvinte de evento" para o clique no botão
    botao.addEventListener('click', function() {
        // Mostra o alerta que estava escondido
        alerta.style.display = 'block';

        // Opcional: esconde o alerta novamente após 3 segundos
        setTimeout(function() {
            alerta.style.display = 'none';
        }, 3000); // 3000 milissegundos = 3 segundos
    });

});