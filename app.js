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
