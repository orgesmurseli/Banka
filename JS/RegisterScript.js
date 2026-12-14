const toggleFjalekalimi = document.getElementById("shfaqFjalekalimin");
const fjalekalimi = document.getElementById("fjalekalimi");
toggleFjalekalimi.addEventListener("click", function () {
  const fjalekalimiShfaqur = fjalekalimi.type === "text";

  if (fjalekalimiShfaqur) {
    fjalekalimi.type = "password";
    toggleFjalekalimi.textContent = "Shfaq";
    toggleFjalekalimi.setAttribute("aria-pressed", "false");
    fjalekalimi.setAttribute("placeholder", "••••••••••");
  } else {
    fjalekalimi.type = "text";
    toggleFjalekalimi.textContent = "Fshih";
    toggleFjalekalimi.setAttribute("aria-pressed", "true");
    fjalekalimi.setAttribute("placeholder", "");
  }
});

const toggleFjalekalimiKonfirmuar = document.getElementById(
  "shfaqFjalekaliminKonfirmuar",
);
const konfirmimFjalekalimi = document.getElementById("konfirmFjalekalimi");
toggleFjalekalimiKonfirmuar.addEventListener("click", function () {
  const fjalekalimiKonfirmuarShfaqur = konfirmimFjalekalimi.type === "text";

  if (fjalekalimiKonfirmuarShfaqur) {
    konfirmimFjalekalimi.type = "password";
    toggleFjalekalimiKonfirmuar.textContent = "Shfaq";
    toggleFjalekalimiKonfirmuar.setAttribute("aria-pressed", "false");
    konfirmimFjalekalimi.setAttribute("placeholder", "••••••••••");
  } else {
    konfirmimFjalekalimi.type = "text";
    toggleFjalekalimiKonfirmuar.textContent = "Fshih";
    toggleFjalekalimiKonfirmuar.setAttribute("aria-pressed", "true");
    konfirmimFjalekalimi.setAttribute("placeholder", "");
  }
});
