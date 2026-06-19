const baseCards = [
  { category: "Quiero", text: "Quiero agua", hint: "Necesidad", tone: "need" },
  { category: "Quiero", text: "Quiero comer", hint: "Necesidad", tone: "need" },
  { category: "Quiero", text: "Quiero mate", hint: "Costumbre", tone: "need" },
  { category: "Quiero", text: "Quiero ir al baño", hint: "Urgente", tone: "need" },
  { category: "Quiero", text: "Quiero descansar", hint: "Pausa", tone: "need" },
  { category: "Quiero", text: "Quiero salir", hint: "Actividad", tone: "need" },
  { category: "Quiero", text: "Quiero música", hint: "Actividad", tone: "need" },
  { category: "Me pasa", text: "Me duele", hint: "Dolor", tone: "body" },
  { category: "Me pasa", text: "Me duele la cabeza", hint: "Dolor", tone: "body" },
  { category: "Me pasa", text: "Me duele el pecho", hint: "Dolor", tone: "body" },
  { category: "Me pasa", text: "Estoy mareado", hint: "Cuerpo", tone: "body" },
  { category: "Me pasa", text: "Tengo frío", hint: "Cuerpo", tone: "body" },
  { category: "Me pasa", text: "Tengo calor", hint: "Cuerpo", tone: "body" },
  { category: "Me pasa", text: "Estoy cansado", hint: "Energía", tone: "body" },
  { category: "Me pasa", text: "No entiendo", hint: "Ayuda", tone: "body" },
  { category: "Me pasa", text: "Esperá", hint: "Tiempo", tone: "body" },
  { category: "Personas", text: "Quiero hablar con vos", hint: "Vínculo", tone: "people" },
  { category: "Personas", text: "Llamá a la familia", hint: "Contacto", tone: "people" },
  { category: "Personas", text: "Estoy bien", hint: "Tranquilizar", tone: "people" },
  { category: "Personas", text: "Gracias", hint: "Social", tone: "people" },
  { category: "Casa", text: "Prendé la luz", hint: "Casa", tone: "home" },
  { category: "Casa", text: "Abrí la puerta", hint: "Acción simple", tone: "home" },
  { category: "Casa", text: "Cerrá la puerta", hint: "Acción simple", tone: "home" },
  { category: "Casa", text: "Apagá la tele", hint: "Casa", tone: "home" },
  { category: "Casa", text: "Subí el volumen", hint: "Casa", tone: "home" },
  { category: "Casa", text: "Bajá el volumen", hint: "Casa", tone: "home" },
  { category: "Sí y no", text: "Sí", hint: "Respuesta", tone: "answer" },
  { category: "Sí y no", text: "No", hint: "Respuesta", tone: "answer" },
  { category: "Sí y no", text: "No sé", hint: "Respuesta", tone: "answer" },
  { category: "Sí y no", text: "Otra vez", hint: "Repetir", tone: "answer" },
  { category: "Sí y no", text: "Más despacio", hint: "Repetir", tone: "answer" },
  { category: "Sí y no", text: "Mostrame", hint: "Apoyo visual", tone: "answer" },
];

const practicePhrases = [
  { text: "El niño dibuja un árbol", parts: ["El niño", "di", "dibuja", "un árbol"] },
  { text: "Lápiz", parts: ["lá", "piz"] },
  { text: "Quiero agua", parts: ["quiero", "agua"] },
  { text: "Me duele", parts: ["me", "duele"] },
  { text: "Estoy bien", parts: ["estoy", "bien"] },
  { text: "No entiendo", parts: ["no", "entiendo"] },
];

const cueWords = {
  A: ["agua", "abrir", "árbol"],
  C: ["comer", "cama", "cabeza"],
  D: ["duele", "dibujar", "descansar"],
  F: ["familia", "frío"],
  L: ["lápiz", "luz", "llamar"],
  M: ["mate", "mamá", "música"],
  P: ["papá", "puerta", "pecho"],
  S: ["sí", "salir", "sentarme"],
  T: ["tele", "tomar"],
};

const storageKey = "comunicadorPapaFrases";
const categoryList = document.querySelector("#categoryList");
const cardGrid = document.querySelector("#cardGrid");
const phraseText = document.querySelector("#phraseText");
const speakPhraseButton = document.querySelector("#speakPhraseButton");
const clearPhraseButton = document.querySelector("#clearPhraseButton");
const tabs = document.querySelectorAll(".tab");
const views = {
  communicate: document.querySelector("#communicateView"),
  practice: document.querySelector("#practiceView"),
  supports: document.querySelector("#supportsView"),
  custom: document.querySelector("#customView"),
};
const slowerButton = document.querySelector("#slowerButton");
const fasterButton = document.querySelector("#fasterButton");
const speedLabel = document.querySelector("#speedLabel");
const practicePhrase = document.querySelector("#practicePhrase");
const practiceHint = document.querySelector("#practiceHint");
const practiceList = document.querySelector("#practiceList");
const listenPracticeButton = document.querySelector("#listenPracticeButton");
const syllableButton = document.querySelector("#syllableButton");
const nextPracticeButton = document.querySelector("#nextPracticeButton");
const customForm = document.querySelector("#customForm");
const customText = document.querySelector("#customText");
const customCategory = document.querySelector("#customCategory");
const savedList = document.querySelector("#savedList");
const cueRow = document.querySelector("#cueRow");
const cueOutput = document.querySelector("#cueOutput");
const choiceA = document.querySelector("#choiceA");
const choiceB = document.querySelector("#choiceB");
const askChoiceButton = document.querySelector("#askChoiceButton");
const choiceQuestion = document.querySelector("#choiceQuestion");

let selectedCategory = "Quiero";
let currentPhrase = "";
let voiceRate = 0.78;
let practiceIndex = 0;
let syllableStep = 0;

function getCustomCards() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || [];
  } catch {
    return [];
  }
}

function saveCustomCards(cards) {
  localStorage.setItem(storageKey, JSON.stringify(cards));
}

function allCards() {
  return [...baseCards, ...getCustomCards()];
}

function speak(text) {
  if (!("speechSynthesis" in window) || !text.trim()) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const voices = window.speechSynthesis.getVoices();
  utterance.voice =
    voices.find((voice) => voice.lang.toLowerCase().startsWith("es-ar")) ||
    voices.find((voice) => voice.lang.toLowerCase().startsWith("es")) ||
    null;
  utterance.lang = utterance.voice?.lang || "es-AR";
  utterance.rate = voiceRate;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}

function updateSpeedLabel() {
  if (voiceRate < 0.72) speedLabel.textContent = "Voz muy lenta";
  else if (voiceRate < 0.9) speedLabel.textContent = "Voz lenta";
  else speedLabel.textContent = "Voz normal";
}

function renderCategories() {
  const categories = [...new Set(allCards().map((card) => card.category))];
  categoryList.innerHTML = "";
  categories.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `category-button${category === selectedCategory ? " active" : ""}`;
    button.textContent = category;
    button.addEventListener("click", () => {
      selectedCategory = category;
      renderCategories();
      renderCards();
    });
    categoryList.append(button);
  });
}

function renderCards() {
  cardGrid.innerHTML = "";
  allCards()
    .filter((card) => card.category === selectedCategory)
    .forEach((card) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `comm-card tone-${card.tone || "need"}`;
      button.innerHTML = `<strong>${card.text}</strong><span>${card.hint || "Frase"}</span>`;
      button.addEventListener("click", () => {
        currentPhrase = card.text;
        phraseText.textContent = currentPhrase;
        speak(currentPhrase);
      });
      cardGrid.append(button);
    });
}

function renderPractice() {
  const item = practicePhrases[practiceIndex];
  practicePhrase.textContent = item.text;
  practiceHint.textContent = "Primero escuchar. Después repetir juntos. Después intentar solo.";
  syllableStep = 0;
  practiceList.innerHTML = "";
  practicePhrases.forEach((phrase, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `practice-item${index === practiceIndex ? " active" : ""}`;
    button.textContent = phrase.text;
    button.addEventListener("click", () => {
      practiceIndex = index;
      renderPractice();
      speak(practicePhrases[practiceIndex].text);
    });
    practiceList.append(button);
  });
}

function renderCues() {
  cueRow.innerHTML = "";
  Object.keys(cueWords).forEach((letter) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "cue-letter";
    button.textContent = letter;
    button.addEventListener("click", () => {
      const words = cueWords[letter].join(", ");
      cueOutput.textContent = `${letter}: ${words}`;
      speak(`${letter}. ${words}`);
    });
    cueRow.append(button);
  });
}

function renderSavedList() {
  const cards = getCustomCards();
  savedList.innerHTML = "";
  if (cards.length === 0) {
    const empty = document.createElement("p");
    empty.className = "custom-note";
    empty.textContent = "Todavía no hay frases agregadas.";
    savedList.append(empty);
    return;
  }

  cards.forEach((card, index) => {
    const row = document.createElement("div");
    row.className = "saved-item";
    const text = document.createElement("span");
    text.textContent = `${card.text} · ${card.category}`;
    const remove = document.createElement("button");
    remove.className = "delete-button";
    remove.type = "button";
    remove.title = "Quitar frase";
    remove.textContent = "X";
    remove.addEventListener("click", () => {
      const nextCards = getCustomCards();
      nextCards.splice(index, 1);
      saveCustomCards(nextCards);
      renderCategories();
      renderCards();
      renderSavedList();
    });
    row.append(text, remove);
    savedList.append(row);
  });
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.classList.remove("active"));
    Object.values(views).forEach((view) => view.classList.remove("active"));
    tab.classList.add("active");
    views[tab.dataset.view].classList.add("active");
  });
});

speakPhraseButton.addEventListener("click", () => speak(currentPhrase || phraseText.textContent));
clearPhraseButton.addEventListener("click", () => {
  currentPhrase = "";
  phraseText.textContent = "Tocá una tarjeta para empezar";
  window.speechSynthesis?.cancel();
});

slowerButton.addEventListener("click", () => {
  voiceRate = Math.max(0.55, voiceRate - 0.1);
  updateSpeedLabel();
});

fasterButton.addEventListener("click", () => {
  voiceRate = Math.min(1, voiceRate + 0.1);
  updateSpeedLabel();
});

listenPracticeButton.addEventListener("click", () => speak(practicePhrases[practiceIndex].text));

syllableButton.addEventListener("click", () => {
  const parts = practicePhrases[practiceIndex].parts;
  const text = parts[syllableStep % parts.length];
  practiceHint.textContent = `Ahora: ${text}`;
  speak(text);
  syllableStep += 1;
});

nextPracticeButton.addEventListener("click", () => {
  practiceIndex = (practiceIndex + 1) % practicePhrases.length;
  renderPractice();
  speak(practicePhrases[practiceIndex].text);
});

customForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = customText.value.trim();
  if (!text) return;
  const cards = getCustomCards();
  cards.push({
    category: customCategory.value,
    text,
    hint: "Familia",
    tone: "people",
  });
  saveCustomCards(cards);
  customText.value = "";
  renderCategories();
  renderCards();
  renderSavedList();
});

document.querySelectorAll("[data-say]").forEach((button) => {
  button.addEventListener("click", () => {
    const text = button.dataset.say;
    currentPhrase = text;
    phraseText.textContent = text;
    speak(text);
  });
});

askChoiceButton.addEventListener("click", () => {
  const first = choiceA.value.trim() || "esto";
  const second = choiceB.value.trim() || "eso";
  const question = `¿Querés ${first} o ${second}?`;
  choiceQuestion.textContent = question;
  speak(question);
});

window.speechSynthesis?.addEventListener("voiceschanged", () => {});

renderCategories();
renderCards();
renderPractice();
renderCues();
renderSavedList();
updateSpeedLabel();
