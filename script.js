// ------------------------------
// GALLERY AUTO SLIDESHOW
// ------------------------------
document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".gallery-slide");
  const dotsContainer = document.querySelector(".gallery-dots");
  let currentSlide = 0;

  // Create dots dynamically
  slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
    dot.addEventListener("click", () => showSlide(index));
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll("button");

  function showSlide(index) {
    slides[currentSlide].classList.remove("active");
    dots[currentSlide].removeAttribute("aria-current");

    currentSlide = index;
    slides[currentSlide].classList.add("active");
    dots[currentSlide].setAttribute("aria-current", "true");
  }

  function nextSlide() {
    let next = (currentSlide + 1) % slides.length;
    showSlide(next);
  }

  // Show first slide initially
  showSlide(0);
  setInterval(nextSlide, 3000); // Change every 3s
});

// ------------------------------
// SCROLL ANIMATION (Fade-in)
// ------------------------------
document.addEventListener("DOMContentLoaded", () => {
  const faders = document.querySelectorAll(".fade-in");

  const appearOptions = {
    threshold: 0.2,
    rootMargin: "0px 0px -50px 0px"
  };

  const appearOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("appear");
      observer.unobserve(entry.target);
    });
  }, appearOptions);

  faders.forEach(fader => {
    appearOnScroll.observe(fader);
  });
});
