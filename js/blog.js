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

// Select all "Read More" buttons
const readMoreButtons = document.querySelectorAll(".project-btn");

readMoreButtons.forEach(button => {
    button.addEventListener("click", () => {
        const fullText = button.previousElementSibling; // assumes full-text is right before the button
        if (fullText && fullText.classList.contains("full-text")) {
            // Toggle visibility
            if (fullText.style.display === "none") {
                fullText.style.display = "block";
                button.textContent = "Read Less";
            } else {
                fullText.style.display = "none";
                button.textContent = "Read More";
            }
        }
    });
});
