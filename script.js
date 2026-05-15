// Sticky Header

const stickyHeader = document.getElementById("stickyHeader");

window.addEventListener("scroll", () => {

  if (window.scrollY > 300) {
    stickyHeader.classList.add("show");
  } else {
    stickyHeader.classList.remove("show");
  }

});

// Carousel

const carousel = document.getElementById("carousel");

const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

nextBtn.addEventListener("click", () => {
  carousel.scrollBy({
    left: 300,
    behavior: "smooth"
  });
});

prevBtn.addEventListener("click", () => {
  carousel.scrollBy({
    left: -300,
    behavior: "smooth"
  });
});