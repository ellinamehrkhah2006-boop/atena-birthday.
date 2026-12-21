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
   PAGE 06 — EXHIBITION SLIDER
===================================== */

document.addEventListener("DOMContentLoaded", () => {

  const exhibition = document.querySelector(".exhibition-page");

  if (!exhibition) return;

  const viewport = exhibition.querySelector(".slider-viewport");
  const track = exhibition.querySelector(".slider-track");
  const slides = Array.from(exhibition.querySelectorAll(".slide"));

  const previousButton = exhibition.querySelector(".previous-button");
  const nextButton = exhibition.querySelector(".next-button");
  const counter = exhibition.querySelector(".slider-counter");
  const dots = Array.from(exhibition.querySelectorAll(".slider-dot"));

  if (!viewport || !track || slides.length === 0) return;

  let currentIndex = 0;
  let touchStartX = 0;
  let touchStartY = 0;

  function resetSlides() {
    slides.forEach((slide) => {
      slide.classList.remove("revealed");

      const curtain = slide.querySelector(".velvet-curtain");

      if (curtain) {
        curtain.classList.remove("is-open");
        curtain.setAttribute("aria-expanded", "false");
      }
    });
  }

  function updateSlider() {

    track.style.transform =
      `translateX(-${currentIndex * 100}%)`;

    counter.textContent =
      `${String(currentIndex + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;

    previousButton.disabled = currentIndex === 0;
    nextButton.disabled = currentIndex === slides.length - 1;

    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentIndex);
      dot.setAttribute(
        "aria-current",
        index === currentIndex ? "true" : "false"
      );
    });
  }

  function goToSlide(index) {

    if (index < 0 || index >= slides.length) return;
    if (index === currentIndex) return;

    resetSlides();

    currentIndex = index;

    updateSlider();
  }

  previousButton.addEventListener("click", () => {
    goToSlide(currentIndex - 1);
  });

  nextButton.addEventListener("click", () => {
    goToSlide(currentIndex + 1);
  });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      goToSlide(index);
    });
  });

  /* CURTAIN REVEAL */

  slides.forEach((slide) => {

    const curtain = slide.querySelector(".velvet-curtain");

    if (!curtain) return;

    curtain.addEventListener("click", () => {

      if (slide !== slides[currentIndex]) return;
      if (slide.classList.contains("revealed")) return;

      curtain.classList.add("is-open");
      slide.classList.add("revealed");

      curtain.setAttribute("aria-expanded", "true");

    });

  });

  /* MOBILE SWIPE */

  viewport.addEventListener("touchstart", (event) => {

    touchStartX = event.changedTouches[0].screenX;
    touchStartY = event.changedTouches[0].screenY;

  }, { passive: true });

  viewport.addEventListener("touchend", (event) => {

    const touchEndX = event.changedTouches[0].screenX;
    const touchEndY = event.changedTouches[0].screenY;

    const differenceX = touchEndX - touchStartX;
    const differenceY = touchEndY - touchStartY;

    if (
      Math.abs(differenceX) < 50 ||
      Math.abs(differenceX) < Math.abs(differenceY)
    ) {
      return;
    }

    if (differenceX < 0) {
      goToSlide(currentIndex + 1);
    } else {
      goToSlide(currentIndex - 1);
    }

  }, { passive: true });

  /* INITIAL STATE */

  resetSlides();
  updateSlider();

});
