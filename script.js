// Carousel 1 Logic (Auto-slides imagebox images)
const images = document.querySelectorAll('.imagebox img');
let currentIndex = 0;

function showNextImage() {
  if (images.length === 0) return;

  images[currentIndex].style.display = 'none';
  currentIndex = (currentIndex + 1) % images.length;
  images[currentIndex].style.display = 'block';
}

if (images.length > 0) {
  setInterval(showNextImage, 3000);
}

// Carousel 2 Logic (Manual Next/Prev slides)
let slideIndex = 0;
const slides = document.querySelectorAll('.slider .box');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function showSlide(n) {
  if (!slides || slides.length === 0) return;

  if (n >= slides.length) {
    slideIndex = 0;
  } else if (n < 0) {
    slideIndex = slides.length - 1;
  } else {
    slideIndex = n;
  }

  slides.forEach((slide) => {
    slide.style.display = 'none';
  });

  slides[slideIndex].style.display = 'block';
}

function nextSlide() {
  showSlide(slideIndex + 1);
}

function prevSlide() {
  showSlide(slideIndex - 1);
}

if (slides.length > 0) {
  showSlide(slideIndex);
  if (nextBtn) nextBtn.addEventListener('click', nextSlide);
  if (prevBtn) prevBtn.addEventListener('click', prevSlide);
}

// Accordion Toggle Logic (automatically works for all .faq-text li items)
const faqItems = document.querySelectorAll(".faq-text li");

faqItems.forEach((item) => {
  item.addEventListener("click", () => {
    item.classList.toggle("showAnswer");
  });
});