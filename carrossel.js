let slideIndex = 1;
mostrarSlides(slideIndex);

// Função para avançar ou voltar os slides
function mudarSlide(n) {
    mostrarSlides(slideIndex += n);
}

// Função para ir para um slide específico
function slideAtual(n) {
    mostrarSlides(slideIndex = n);
}

// Função principal que controla o carrossel
function mostrarSlides(n) {
    let i;
    let slides = document.getElementsByClassName("carrossel-item");
    let indicadores = document.getElementsByClassName("indicador");

    // Lógica para o carrossel ser circular
    if (n > slides.length) {
        slideIndex = 1;
    }
    if (n < 1) {
        slideIndex = slides.length;
    }

    // "Esconde" todos os slides removendo a classe "ativo"
    for (i = 0; i < slides.length; i++) {
        slides[i].classList.remove("ativo");
    }

    // Remove a classe "ativo" de todos os indicadores
    for (i = 0; i < indicadores.length; i++) {
        indicadores[i].classList.remove("ativo");
    }

    // Mostra o slide correto e o indicador correspondente adicionando a classe "ativo"
    slides[slideIndex - 1].classList.add("ativo");
    indicadores[slideIndex - 1].classList.add("ativo");
}