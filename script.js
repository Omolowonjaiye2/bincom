
// MOBILE NAVIGATION

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {

  const isOpen = nav.classList.toggle("open");

  menuButton.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

});

// CLOSE MOBILE MENU WHEN A LINK IS CLICKED

document.querySelectorAll(".nav-link").forEach((link) => {

  link.addEventListener("click", () => {

    nav.classList.remove("open");

    menuButton.setAttribute("aria-expanded", "false");

    document.querySelectorAll(".nav-link").forEach((item) => {
      item.classList.remove("active");
    });

    link.classList.add("active");

  });

});


// SCROLL REVEAL ANIMATION

const revealObserver = new IntersectionObserver((entries) => {

  entries.forEach((entry) => {

    if (entry.isIntersecting) {

      entry.target.classList.add("visible");

      revealObserver.unobserve(entry.target);

    }

  });

}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach((element) => {

  revealObserver.observe(element);

});


// IMAGE LIGHTBOX

const lightbox = document.querySelector(".lightbox");

const lightboxImage = lightbox.querySelector("img");

const closeLightbox = () => {

  lightbox.classList.remove("open");

  lightbox.setAttribute("aria-hidden", "true");

  lightboxImage.src = "";

};


// OPEN GALLERY IMAGE

document.querySelectorAll(".gallery-item").forEach((item) => {

  item.addEventListener("click", () => {

    lightboxImage.src = item.dataset.image;

    lightboxImage.alt = item.querySelector("img").alt;

    lightbox.classList.add("open");

    lightbox.setAttribute("aria-hidden", "false");

  });

});


// CLOSE LIGHTBOX BUTTON

lightbox.querySelector(".lightbox-close").addEventListener(
  "click",
  closeLightbox
);


// CLOSE LIGHTBOX WHEN BACKGROUND IS CLICKED

lightbox.addEventListener("click", (event) => {

  if (event.target === lightbox) {

    closeLightbox();

  }

});


// CLOSE LIGHTBOX WITH ESCAPE KEY

document.addEventListener("keydown", (event) => {

  if (event.key === "Escape") {

    closeLightbox();

  }

});


// AUTOMATIC COPYRIGHT YEAR

document.querySelector("#year").textContent =
  new Date().getFullYear();
