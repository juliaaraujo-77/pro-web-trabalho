document.addEventListener("DOMContentLoaded", () => {
  // Função para adicionar efeito de digitação
  function digitarTexto(elemento, texto, delay = 100) {
    elemento.textContent = "";
    let i = 0;
    function digitar() {
      if (i < texto.length) {
        elemento.textContent += texto.charAt(i);
        i++;
        setTimeout(digitar, delay);
      }
    }
    digitar();
  }

  // Seleciona tanto h1 quanto h2
  const titulos = document.querySelectorAll("h1, h2");
  titulos.forEach((titulo) => {
    const textoOriginal = titulo.textContent;
    digitarTexto(titulo, textoOriginal);
  });

  // Adicição de efeito de brilho nos botões e links
  const botoes = document.querySelectorAll("button, a");
  botoes.forEach((btn) => {
    btn.addEventListener("mouseenter", () => {
      btn.style.transition = "0.3s";
      btn.style.transform = "scale(1.1)";
      btn.style.boxShadow = "0px 4px 12px rgba(0,0,0,0.3)";
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "scale(1)";
      btn.style.boxShadow = "none";
    });
  });

  // efeito de fade-in
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 1.2s ease-in";
  setTimeout(() => {
    document.body.style.opacity = "1";
  }, 200);
});