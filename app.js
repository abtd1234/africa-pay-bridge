// AFRICAPAY BRIDGE

let currentLanguage = "en";

// PAGE NAVIGATION
function showSection(sectionId) {
  const sections = document.querySelectorAll(".section");

  sections.forEach(section => {
    section.classList.add("hidden");
  });

  const target = document.getElementById(sectionId);

  if (target) {
    target.classList.remove("hidden");
  }
}

// LANGUAGE SWITCHING
function changeLanguage() {
  currentLanguage =
    currentLanguage === "en" ? "am" : "en";

  document.querySelectorAll(".en").forEach(item => {
    item.classList.toggle("hidden", currentLanguage !== "en");
  });

  document.querySelectorAll(".am").forEach(item => {
    item.classList.toggle("hidden", currentLanguage !== "am");
  });

  document.documentElement.lang = currentLanguage;
}

console.log("AfricaPay Bridge is running!");
// DEMO CURRENCY RATES
// Illustrative rates only, not live market rates.

const demoRates = {
  ETB: 150,
  KES: 130,
  NGN: 1500,
  GHS: 15,
  USD: 1,
  EUR: 0.92
};

function convertCurrency() {
  const amount = Number(
    document.getElementById("exchangeAmount").value
  );

  const from = document.getElementById("fromCurrency").value;
  const to = document.getElementById("toCurrency").value;

  const result = document.getElementById("exchangeResult");

  if (!Number.isFinite(amount) || amount <= 0) {
    result.textContent = "Please enter a valid amount.";
    return;
  }

  const usdValue = amount / demoRates[from];
  const converted = usdValue * demoRates[to];

  result.textContent =
    amount.toFixed(2) + " " + from +
    " = " + converted.toFixed(2) + " " + to;
}
