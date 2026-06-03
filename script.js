const navToggle = document.querySelector(".nav__toggle");
const navLinks = document.querySelector(".nav__links");
const ageForm = document.querySelector("#form-idade");
const ageInput = document.querySelector("#idade");
const ageResult = document.querySelector("#resultado-idade");
const riskForm = document.querySelector("#form-risco");
const riskResult = document.querySelector("#resultado-risco");
const riskBar = document.querySelector("#barra-risco");
const clearRiskButton = document.querySelector("#limpar-risco");
const accordion = document.querySelector("[data-accordion]");

// O menu mobile usa aria-expanded para manter o estado claro para leitores de tela.
navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    navLinks.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

// Cada faixa etária tem um texto prático e proporcional ao nível de autonomia esperado.
const ageGuides = [
  {
    min: 0,
    max: 5,
    title: "Mediação total e presença constante",
    text: "Priorize uso acompanhado, conteúdos adequados, tempo curto e dispositivos em espaços compartilhados.",
    level: "safe",
  },
  {
    min: 6,
    max: 8,
    title: "Regras simples e acompanhamento ativo",
    text: "Combine horários, revise aplicativos, ensine a não falar com desconhecidos e acompanhe jogos ou vídeos.",
    level: "safe",
  },
  {
    min: 9,
    max: 12,
    title: "Autonomia gradual com checagens frequentes",
    text: "Converse sobre privacidade, senhas, exposição de imagem, cyberbullying e pedidos suspeitos.",
    level: "warning",
  },
  {
    min: 13,
    max: 17,
    title: "Confiança com responsabilidade e rede de apoio",
    text: "Estimule pensamento crítico, preserve canais de diálogo e monitore sinais de sofrimento, chantagem ou aliciamento.",
    level: "warning",
  },
];

ageForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (ageInput.value.trim() === "") {
    renderAgeResult({
      title: "Idade não informada",
      text: "Digite uma idade entre 0 e 17 anos para receber a orientação.",
      level: "danger",
    });
    return;
  }

  const age = Number(ageInput.value);

  if (!Number.isInteger(age) || age < 0 || age > 17) {
    renderAgeResult({
      title: "Idade fora da faixa do simulador",
      text: "Informe uma idade válida entre 0 e 17 anos para receber a orientação.",
      level: "danger",
    });
    return;
  }

  const guide = ageGuides.find((item) => age >= item.min && age <= item.max);
  renderAgeResult(guide);
});

function renderAgeResult(guide) {
  ageResult.classList.remove("is-warning", "is-danger");

  if (guide.level === "warning") {
    ageResult.classList.add("is-warning");
  }

  if (guide.level === "danger") {
    ageResult.classList.add("is-danger");
  }

  ageResult.innerHTML = `
    <span class="result-box__label">Orientação</span>
    <h3>${guide.title}</h3>
    <p>${guide.text}</p>
  `;
}

riskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  updateRiskResult();
});

clearRiskButton.addEventListener("click", () => {
  riskForm.reset();
  renderRiskResult(0, "Sem avaliação", "Selecione os sinais percebidos e calcule o nível de risco.", "safe");
});

function updateRiskResult() {
  const checkedItems = [...riskForm.querySelectorAll("input[name='risco']:checked")];
  const score = checkedItems.reduce((total, item) => total + Number(item.value), 0);

  if (score === 0) {
    renderRiskResult(10, "Risco baixo", "Mantenha diálogo, regras claras e acompanhamento proporcional à idade.", "safe");
    return;
  }

  if (score <= 4) {
    renderRiskResult(45, "Risco moderado", "Reforce a supervisão, preserve registros e converse com a criança ou adolescente sem culpabilização.", "warning");
    return;
  }

  renderRiskResult(90, "Risco grave", "Preserve evidências, não confronte suspeitos e acione canais oficiais de denúncia ou emergência.", "danger");
}

function renderRiskResult(width, title, text, level) {
  riskBar.style.width = `${width}%`;
  riskBar.classList.remove("is-warning", "is-danger");
  riskResult.classList.remove("is-warning", "is-danger");

  if (level === "warning") {
    riskBar.classList.add("is-warning");
    riskResult.classList.add("is-warning");
  }

  if (level === "danger") {
    riskBar.classList.add("is-danger");
    riskResult.classList.add("is-danger");
  }

  riskResult.innerHTML = `
    <span class="result-box__label">Nível atual</span>
    <h3>${title}</h3>
    <p>${text}</p>
  `;
}

// A sanfona fecha o item anterior para reduzir ruído visual em telas pequenas.
accordion.addEventListener("click", (event) => {
  const trigger = event.target.closest(".accordion__trigger");

  if (!trigger) {
    return;
  }

  const currentPanel = trigger.nextElementSibling;
  const isExpanded = trigger.getAttribute("aria-expanded") === "true";

  accordion.querySelectorAll(".accordion__trigger").forEach((item) => {
    item.setAttribute("aria-expanded", "false");
    item.querySelector("span").textContent = "+";
    item.nextElementSibling.hidden = true;
  });

  if (!isExpanded) {
    trigger.setAttribute("aria-expanded", "true");
    trigger.querySelector("span").textContent = "-";
    currentPanel.hidden = false;
  }
});
