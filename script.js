document.addEventListener("DOMContentLoaded", () => {
  // Código para a animação do Organograma (mouseover)
  const organogramaSection = document.getElementById("organograma");
  const organogramaImageContainer = document.getElementById(
    "organogramaImageContainer"
  );

  if (organogramaSection && organogramaImageContainer) {
    organogramaSection.addEventListener("mouseenter", () => {
      // Adiciona a classe 'show' para iniciar a animação
      if (!organogramaImageContainer.classList.contains("show")) {
        organogramaImageContainer.classList.add("show");
      }
    });
  }

  // ... (seu código de Scroll Reveal deve vir aqui, se tiver) ...
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        } else {
          // entry.target.classList.remove('visible'); // Opcional
        }
      });
    },
    {
      threshold: 0.1,
    }
  );

  document.querySelectorAll(".scroll-reveal").forEach((element) => {
    observer.observe(element);
  });
});

/* ================================================= */
/* 2. SCROLL SUAVE PARA LINKS DE NAVEGAÇÃO */
/* ================================================= */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    // Verifica se o hash não está vazio e se é diferente do hash atual (para evitar loop)
    if (
      this.getAttribute("href") !== "#" &&
      this.getAttribute("href") !== window.location.hash
    ) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        // Calcula a posição para rolar, subtraindo a altura do cabeçalho fixo
        const headerHeight = document.querySelector(".header").offsetHeight;
        const targetPosition = targetElement.offsetTop - headerHeight - 10; // -10 para um pequeno padding

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    }
  });
});

/* ================================================= */
/* 3. FUNCIONALIDADE ADICIONAL (Exemplo: Alerta de Contato) */
/* ================================================= */
// Simplesmente para demonstrar uma função JS
const contatoAnchor = document.querySelector('a[href="#contato"]');
if (contatoAnchor) {
  contatoAnchor.addEventListener("click", () => {
    // O scroll já acontece acima, este é só um feedback extra
  });
}
