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
