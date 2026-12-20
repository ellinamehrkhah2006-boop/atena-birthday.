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
