// LOGIN
document.getElementById("btnLogin").addEventListener("click", () => {
  const cnpj = document.getElementById("cnpj").value.trim();
  const senha = document.getElementById("senha").value.trim();

  if (cnpj === "12.345.678/0001-99" && senha === "123456") {
    document.getElementById("login").style.display = "none";
    document.getElementById("sistema").style.display = "flex";
  } else {
    alert("CNPJ ou senha inválidos");
  }
});

// MENU SPA
const buttons = document.querySelectorAll(".sidebar .item[data-page]");
const cards = document.querySelectorAll(".card");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const page = btn.dataset.page;

    cards.forEach(card => card.classList.remove("ativo"));
    document.getElementById(page).classList.add("ativo");
  });
});

// LOGOUT
document.getElementById("btnLogout").addEventListener("click", () => {
  document.getElementById("sistema").style.display = "none";
  document.getElementById("login").style.display = "flex";
});
