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
// DEMO ONLY: No real payment is processed.
function simulateAirlinePayment() {
  const name = document.getElementById("passengerName").value.trim();
  const from = document.getElementById("flightFrom").value.trim();
  const to = document.getElementById("flightTo").value.trim();
  const amount = Number(document.getElementById("ticketAmount").value);
  const method = document.getElementById("airlinePaymentMethod").value;
  const result = document.getElementById("airlinePaymentResult");

  if (!name || !from || !to || !Number.isFinite(amount) || amount <= 0) {
    result.textContent = "Please complete all fields with a valid amount.";
    return;
  }

  const reference = "APB-DEMO-" + Date.now().toString().slice(-8);

  result.textContent =
    "DEMO SUCCESS — no real payment was made. " +
    "Passenger: " + name +
    " | Route: " + from + " to " + to +
    " | Amount: USD " + amount.toFixed(2) +
    " | Method: " + method +
    " | Reference: " + reference;
}
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("paymentForm");

  if (form) {
    form.classList.add("hidden");
  }
});
// PAYMENT FORM
function openPaymentForm(method) {
  document.getElementById("paymentForm").classList.remove("hidden");
  document.getElementById("selectedMethod").textContent =
    "Selected Method: " + method;
}

function closePaymentForm() {
  document.getElementById("paymentForm").classList.add("hidden");
}

function savePayment() {
  const name = document.getElementById("customerName").value.trim();
  const amount = Number(document.getElementById("paymentAmount").value);
  const method = document.getElementById("selectedMethod").textContent;

  if (!name || !Number.isFinite(amount) || amount <= 0) {
    alert("Please enter a test name and a valid amount.");
    return;
  }

  const payment = {
    name: name,
    amount: amount,
    method: method,
    date: new Date().toLocaleString()
  };

  let payments = JSON.parse(localStorage.getItem("demoPayments") || "[]");
  payments.push(payment);
 localStorage.setItem("demoPayments", JSON.stringify(payments));
displayTransactions(); 

  alert("Demo payment saved successfully!");

  document.getElementById("customerName").value = "";
  document.getElementById("paymentAmount").value = "";
  closePaymentForm();
}
function displayTransactions() {
  const list = document.getElementById("transactionList");
  if (!list) return;

  const payments = JSON.parse(
    localStorage.getItem("demoPayments") || "[]"
  );

  list.innerHTML = "";

  if (payments.length === 0) {
    list.textContent = "No transactions yet.";
    return;
  }

  payments.forEach(function(payment, index) {
    const item = document.createElement("div");
    item.className = "card";

    const name = document.createElement("p");
    name.textContent = "Customer: " + payment.name;

    const amount = document.createElement("p");
    amount.textContent = "Amount: " + payment.amount;

    const method = document.createElement("p");
    method.textContent = payment.method;

    const date = document.createElement("p");
    date.textContent = "Date: " + payment.date;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete Transaction";
    deleteButton.onclick = function() {
      deleteTransaction(index);
    };

    item.append(name, amount, method, date, deleteButton);
    list.appendChild(item);
  });
}

function deleteTransaction(index) {
  if (!confirm("Delete this demo transaction?")) return;

  let payments = JSON.parse(
    localStorage.getItem("demoPayments") || "[]"
  );

  payments.splice(index, 1);

  localStorage.setItem("demoPayments", JSON.stringify(payments));

  displayTransactions();

  alert("Demo transaction deleted.");
}


  list.innerHTML = "";

  payments.forEach(function(payment) {
    const item = document.createElement("div");
    item.className = "card";

    const name = document.createElement("p");
    name.textContent = "Customer: " + payment.name;

    const amount = document.createElement("p");
    amount.textContent = "Amount: " + payment.amount;

    const method = document.createElement("p");
    method.textContent = payment.method;

    const date = document.createElement("p");
    date.textContent = "Date: " + payment.date;

    item.append(name, amount, method, date);
    list.appendChild(item);
  });
}

document.addEventListener("DOMContentLoaded", displayTransactions);
