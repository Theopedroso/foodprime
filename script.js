function filtrar(tipo) {
  const itens = document.querySelectorAll(".menu-item");

  itens.forEach(item => {
    if (tipo === "todos") {
      item.style.display = "block";
    } else {
      if (item.classList.contains(tipo)) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    }
  });
}

// scroll suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();

    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({
        behavior: "smooth"
      });
  });
});