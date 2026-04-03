const slides = document.querySelectorAll(".slide");
let current = 0;

function showSlide(index) {
    slides.forEach(s => s.classList.remove("active"));
    slides[index].classList.add("active");
}

document.getElementById("next").onclick = () => {
    current = (current + 1) % slides.length;
    showSlide(current);
};

document.getElementById("prev").onclick = () => {
    current = (current - 1 + slides.length) % slides.length;
    showSlide(current);
};

showSlide(current);

//WYSUWANE MENU
const navWrapper = document.getElementById('nav-wrapper');
const navHandle = document.getElementById('nav-handle');

navHandle.addEventListener('click', () => {
    navWrapper.classList.toggle('open');
});
