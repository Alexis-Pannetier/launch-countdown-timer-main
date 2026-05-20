const rawCountdownDate =
  import.meta.env?.VITE_COUNTDOWN_DATE ||
  window.COUNTDOWN_DATE ||
  "2027-01-01T00:00:00";
const parsedCountdownDate = new Date(rawCountdownDate);
const countToDate = Number.isNaN(parsedCountdownDate.getTime())
  ? new Date("2027-01-01T00:00:00")
  : parsedCountdownDate;
let previousTimeBetweenDates;

setInterval(() => {
  const currentDate = new Date();
  const timeBetweenDates = Math.max(
    0,
    Math.ceil((countToDate - currentDate) / 1000),
  );
  flipAllCards(timeBetweenDates);

  previousTimeBetweenDates = timeBetweenDates;
}, 250);

function flipAllCards(time) {
  const seconds = time % 60;
  const minutes = Math.floor(time / 60) % 60;
  const hours = Math.floor(time / 3600) % 24;
  let days = Math.floor(time / (3600 * 24));
  // Calculer dynamiquement le nombre de chiffres à afficher (minimum 2)
  let padLength = Math.max(2, String(days).length);
  flip(document.querySelector("[data-days]"), days, padLength);
  flip(document.querySelector("[data-hours]"), hours);
  flip(document.querySelector("[data-minutes]"), minutes);
  flip(document.querySelector("[data-seconds]"), seconds);
}

function flip(flipCard, newNumber, padLength = 2) {
  const topHalf = flipCard.querySelector(".top");
  const startNumber = topHalf.textContent;
  // Ajoute des zéros devant selon padLength
  const showNewNumber = String(newNumber).padStart(padLength, "0");
  if (showNewNumber == startNumber) return;

  const bottomHalf = flipCard.querySelector(".bottom");
  const topFlip = document.createElement("div");
  topFlip.classList.add("top-flip");
  const bottomFlip = document.createElement("div");
  bottomFlip.classList.add("bottom-flip");

  topHalf.textContent = startNumber;
  bottomHalf.textContent = startNumber;
  topFlip.textContent = startNumber;
  bottomFlip.textContent = showNewNumber;

  topFlip.addEventListener("animationstart", (e) => {
    topHalf.textContent = showNewNumber;
  });

  topFlip.addEventListener("animationend", (e) => {
    topFlip.remove();
  });
  bottomFlip.addEventListener("animationend", (e) => {
    bottomHalf.textContent = showNewNumber;
    bottomFlip.remove();
  });
  flipCard.append(topFlip, bottomFlip);
}
