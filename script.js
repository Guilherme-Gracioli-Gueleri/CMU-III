const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");

//Filtro por texto
searchInput.addEventListener("keyup", function() {
  filtrarTabela();
});

//Filtro por status (✅, ❌, ⚠️)
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    filtrarTabela(btn.getAttribute("data-status"));
  });
});

function filtrarTabela(statusSelecionado = document.querySelector(".filter-btn.active")?.dataset.status || "all") {
  const termo = searchInput.value.toLowerCase();
  const tabelas = document.querySelectorAll("table");

  tabelas.forEach(tabela => {
    const linhas = tabela.querySelectorAll("tbody tr");
    linhas.forEach(linha => {
      const texto = linha.textContent.toLowerCase();
      const status = linha.cells[2]?.textContent.trim();
      const correspondeTexto = texto.includes(termo);
      const correspondeStatus = (statusSelecionado === "all") || (status === statusSelecionado);

      linha.style.display = (correspondeTexto && correspondeStatus) ? "" : "none";
    });
  });
}

// Define "Mostrar Tudo" como ativo no início
document.querySelector('[data-status="all"]').classList.add("active");
