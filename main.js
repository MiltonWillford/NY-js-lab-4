//Laboration 4 JavaScript. Av Milton Willford

document.addEventListener("DOMContentLoaded", function () { //Hämtar alla element som krävs från HTML-koden.
  const fullNameInput = document.getElementById("fullname"); //const-variabel eftersom värdet ska förbli detsamma överallt.
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const fontSelect = document.getElementById("font");
  const previewName = document.getElementById("previewfullname");
  const previewEmail = document.getElementById("previewemail");
  const previewPhone = document.getElementById("previewphone");
  const errorList = document.getElementById("errorlist");
  const generateBtn = document.getElementById("generate");
  const clearBtn = document.getElementById("clear");

function validateInputs() { //funktion för att validera fälten och deras innehåll
    const errors = [];
  if (fullNameInput.value.trim() === "") { //kod för felmeddelande om namnet saknas
      errors.push("Namn krävs.");
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; //kod för epost ifall formatet är fel eller inmatning saknas
    if (emailInput.value.trim() === "") {
      errors.push("E-post krävs.");
    } else if (!emailPattern.test(emailInput.value.trim())) {
      errors.push("E-postadressen är ogiltig.");
    }
    const phonePattern = /^[0-9\s+\-]{6,}$/; //kod för felmeddelande ifall telefonnumret saknas eller innehåller andra tecken än siffror
    if (phoneInput.value.trim() === "") {
      errors.push("Telefonnummer krävs.");
    } else if (!phonePattern.test(phoneInput.value.trim())) {
      errors.push("Telefonnumret är ogiltigt.");
    }
    return errors;
  }
function showErrors(errors) { //kod för att visa felmeddelanden i en unordered list <ul> enligt instruktionerna
    errorList.innerHTML = "";
    if (errors.length > 0) {
      errors.forEach(msg => {
        const li = document.createElement("li");
        li.textContent = msg;
        errorList.appendChild(li);
      });
    }
  }
function updateCard() { //kod för att uppdatera studentkortet enligt de villkor som angivits tidigare
    const font = fontSelect.value;

    previewName.textContent = fullNameInput.value.trim();
    previewEmail.textContent = emailInput.value.trim();
    previewPhone.textContent = phoneInput.value.trim();

    previewName.style.fontFamily = font;
    previewEmail.style.fontFamily = font;
    previewPhone.style.fontFamily = font;
  }
generateBtn.addEventListener("click", (e) => { //kod flr "generate" knappen
    e.preventDefault();

    const errors = validateInputs();

    if (errors.length > 0) { //om fler fel än 0 så återställs och töms kortet och användaren får börja om
      showErrors(errors);
      previewName.textContent = "Namn";
      previewEmail.textContent = "E-post";
      previewPhone.textContent = "Telefon";
    } else {
      showErrors([]); //rensar fel-loggen när nytt försök ska göras. Alltså visas inte gamla fel för användaren
      updateCard();   //refreshar kortet
    }
  });
  clearBtn.addEventListener("click", (e) => { //knapp som rensar formuläret
    e.preventDefault();
    fullNameInput.value=""; //kod som ger input för namn, epost och telnummer "", dvs. ingenting, fälten töms
    emailInput.value="";
    phoneInput.value="";
    fontSelect.selectedIndex = 0; //kod som återställer typsnittet till det ursprungliga, Georgia.

    errorList.innerHTML = ""; //kod som rensar felen och kortet
    previewName.textContent = "Namn";
    previewEmail.textContent = "E-post";
    previewPhone.textContent = "Telefon";

    const defaultFont = "Georgia";
    previewName.style.fontFamily = defaultFont;
    previewEmail.style.fontFamily = defaultFont;
    previewPhone.style.fontFamily = defaultFont;
  });
});
