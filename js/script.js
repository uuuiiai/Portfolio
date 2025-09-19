// ------------------- HEADER SHRINK ON SCROLL -------------------
window.addEventListener("scroll", function () {
    const header = document.querySelector("header");
    if (window.scrollY > 50) {
        header.classList.add("shrink");
    } else {
        header.classList.remove("shrink");
    }
});

// ------------------- CONTACT FORM SUBMISSION -------------------
document.getElementById('contact-form').addEventListener('submit', function (e) {
    e.preventDefault();

    fetch("https://formspree.io/f/mgvzdgoz", {
        method: "POST",
        body: new FormData(this),
        headers: { 'Accept': 'application/json' }
    })
    .then(response => {
        if (response.ok) {
            alert("Thanks for your message!");
            this.reset();
        } else {
            alert("Oops! Something went wrong.");
        }
    })
    .catch(() => alert("Error sending message."));
});

// ------------------- HAMBURGER / SIDE MENU -------------------
document.addEventListener("DOMContentLoaded", function () {
    const hamburger = document.getElementById('hamburger');
    const sideMenu = document.getElementById('sideMenu');
    const closeBtn = document.getElementById('closeBtn');

    // Open side menu
    hamburger.addEventListener('click', () => {
        sideMenu.classList.add('active');
    });

    // Close side menu
    closeBtn.addEventListener('click', () => {
        sideMenu.classList.remove('active');
    });

    // Close side menu when clicking outside
    window.addEventListener('click', (e) => {
        if (!sideMenu.contains(e.target) && !hamburger.contains(e.target)) {
            sideMenu.classList.remove('active');
        }
    });
});

// ------------------- PROJECT SLIDER (SWIPE + DRAG + BUTTONS) -------------------
const slider = document.querySelector('.project-slider');
let slides = document.querySelectorAll(".project-slide");

// Buttons
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

// ------------------- SLIDE FUNCTIONS -------------------
function nextSlide() {
    const first = slides[0];
    slider.appendChild(first);
    slides = document.querySelectorAll(".project-slide");
}

function prevSlide() {
    const last = slides[slides.length - 1];
    slider.insertBefore(last, slides[0]);
    slides = document.querySelectorAll(".project-slide");
}

// Arrow button clicks
if (prevBtn) prevBtn.addEventListener('click', prevSlide);
if (nextBtn) nextBtn.addEventListener('click', nextSlide);

// ------------------- TOUCH / MOUSE DRAG -------------------
let startX = 0;
let endX = 0;
let isDragging = false;

// Touch
slider.addEventListener('touchstart', e => startX = e.touches[0].clientX);
slider.addEventListener('touchmove', e => endX = e.touches[0].clientX);
slider.addEventListener('touchend', handleSwipe);

// Mouse
slider.addEventListener('mousedown', e => {
    isDragging = true;
    startX = e.clientX;
});
slider.addEventListener('mousemove', e => {
    if (!isDragging) return;
    endX = e.clientX;
});
slider.addEventListener('mouseup', () => { if (isDragging) handleSwipe(); });
slider.addEventListener('mouseleave', () => isDragging = false);

// Swipe / drag handler
function handleSwipe() {
    if (startX - endX > 50) nextSlide();
    else if (endX - startX > 50) prevSlide();
    isDragging = false;
    startX = endX = 0;
}

// ------------------- SKILLS ANIMATION -------------------
document.addEventListener('DOMContentLoaded', () => {
    const skillCards = document.querySelectorAll('.skill-card');

    function animateSkills() {
        const triggerPoint = window.innerHeight * 0.85;

        skillCards.forEach(card => {
            const bar = card.querySelector('.skill-bar span');
            const percentage = card.querySelector('.skill-percentage');
            const barTop = card.getBoundingClientRect().top;
            const skillLevel = bar.getAttribute('data-skill');

            if (barTop < triggerPoint && barTop > 0) {
                if (!bar.classList.contains('filled')) {
                    bar.classList.add('filled');
                    bar.style.width = skillLevel + '%';

                    let count = 0;
                    const interval = setInterval(() => {
                        if (count >= skillLevel) clearInterval(interval);
                        percentage.textContent = count + '%';
                        count++;
                    }, 20);
                }
            } else {
                bar.classList.remove('filled');
                bar.style.width = '0%';
                percentage.textContent = '0%';
            }
        });
    }

    window.addEventListener('scroll', animateSkills);
    animateSkills();
});
