// Elements
const form = document.querySelector("#form");
const btn = document.querySelector("#btn-calc")

const inputName = document.querySelector("#name");
const inputNumber = document.querySelector("#number");

const inputs = document.querySelectorAll("[data-type]");

const areaSelect = document.querySelector("#typefood");

const checkDecoration = document.querySelector("#checkDecoration");
const checkAnimator = document.querySelector("#checkAnimator");

const resultContainer = document.querySelector("#result-container");
const resultMessage = document.querySelector("#result-message");

const priceDecoration = 400;
const priceAnimator = 350;

// functions
const resultCalc = (guests, selectedFood, decoration, animator) => {
  let valueFood;

  if (selectedFood === "simple") {
    valueFood = 30;
  } else if (selectedFood === "complete") {
    valueFood = 50;
  } else if (selectedFood === "premium") {
    valueFood = 70;
  }

  let total = guests * valueFood;

  if (decoration) {
    total += priceDecoration;
  }

  if (animator) {
    total += priceAnimator;
  }

  return total;
};

const createMessage = (name, result) => {
  resultMessage.textContent = `Olá, ${name}! O valor da sua festa é: R$${result}`;

  resultContainer.classList.remove("hidden");
};

const cleanInputs = () => {
  inputName.value = "";
  inputNumber.value = "";
  areaSelect.value = "simple";

  checkDecoration.checked = false;
  checkAnimator.checked = false;
};

const validNumber = (text) => {
  return text.replace(/[^\d]/g, "").slice(0, 3);
};

const validName = (text) => {
  return text.replace(/[^a-zA-Z]/g, "");
};

// Events
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const clientName = inputName.value;

  const guestsNumber = +inputNumber.value;

  const selectedFood = areaSelect.value;

  const checkD = checkDecoration.checked;

  const checkA = checkAnimator.checked;

  if (!clientName || !guestsNumber) return;

  btn.disabled = true;
  btn.textContent = "Calculando..."

  resultContainer.classList.add("hidden");

  setTimeout(() => {
    createMessage(
      clientName,
      resultCalc(guestsNumber, selectedFood, checkD, checkA)
    );
    cleanInputs();

    btn.disabled = false;
    btn.textContent = "Calcular orçamento"
  }, 2000);
});

// Valid Inputs
inputs.forEach((input) => {
  input.addEventListener("input", (e) => {
    const type = e.target.dataset.type;
    let value = e.target.value;

    if (type === "name") {
      e.target.value = validName(value);
    } else if (type === "number") {
      e.target.value = validNumber(value);
    }
  });
});
