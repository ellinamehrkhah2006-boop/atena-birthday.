document.addEventListener("DOMContentLoaded", () => {

  const cover = document.querySelector(".cover");
  const enterButton = document.querySelector(".enter-button");

  if (!cover || !enterButton) return;

  // Smooth entrance
  cover.classList.add("loaded");

  // Button interaction
  enterButton.addEventListener("click", (event) => {

    const destination = enterButton.getAttribute("href");

    if (!destination) return;

    event.preventDefault();

    cover.classList.add("leaving");

    setTimeout(() => {
      window.location.href = destination;
    }, 450);

  });

});
document.addEventListener("DOMContentLoaded", () => {

  const envelopes = document.querySelectorAll(".envelope-card");

  envelopes.forEach((envelope) => {

    envelope.addEventListener("click", () => {

      const isOpen = envelope.classList.contains("is-open");

      // Close the other letters first
      envelopes.forEach((item) => {
        item.classList.remove("is-open");
        item.setAttribute("aria-expanded", "false");
      });

      // Toggle the selected letter
      if (!isOpen) {
        envelope.classList.add("is-open");
        envelope.setAttribute("aria-expanded", "true");
      }

    });

  });

});
/* =====================================
   THE ATENA EFFECT — ACCORDION
===================================== */

document.addEventListener("DOMContentLoaded", () => {

  const notes = document.querySelectorAll(".folded-note");

  notes.forEach((note) => {

    const trigger = note.querySelector(".note-trigger");

    trigger.addEventListener("click", () => {

      const isAlreadyOpen = note.classList.contains("is-open");

      // Close every note first
      notes.forEach((item) => {
        item.classList.remove("is-open");

        const button = item.querySelector(".note-trigger");
        button.setAttribute("aria-expanded", "false");
      });

      // Open the selected note
      if (!isAlreadyOpen) {
        note.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }

    });

  });

});
/* =====================================
   19 WISHES — BALLOON INTERACTION
===================================== */

document.addEventListener("DOMContentLoaded", () => {
  const balloons = document.querySelectorAll(".wish-balloon");

  balloons.forEach((balloon) => {
    balloon.addEventListener("click", () => {
      const wasOpen = balloon.classList.contains("is-floating");

      balloons.forEach((item) => {
        item.classList.remove("is-floating");
        item.setAttribute("aria-expanded", "false");
      });

      if (!wasOpen) {
        balloon.classList.add("is-floating");
        balloon.setAttribute("aria-expanded", "true");
      }
    });
  });
});

/* =====================================
   PAGE 06 — EXHIBITION INTERACTIONS
===================================== */

document.addEventListener("DOMContentLoaded", () => {

  const exhibition = document.querySelector(".exhibition-page");

  if (!exhibition) return;

  const artworks = exhibition.querySelectorAll(".artwork");

  artworks.forEach((artwork) => {

    const curtain = artwork.querySelector(".velvet-curtain");

    if (!curtain) return;

    curtain.addEventListener("click", () => {

      if (artwork.classList.contains("revealed")) return;

      curtain.classList.add("is-open");
      artwork.classList.add("revealed");

      curtain.setAttribute("aria-expanded", "true");

    });

  });

});
