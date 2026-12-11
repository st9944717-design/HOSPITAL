
// MOBILE NAVIGATION
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});

// CLOSE MOBILE MENU AFTER CLICKING LINK
document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });
});

// SET MINIMUM APPOINTMENT DATE TO TODAY
const dateInput = document.getElementById("date");

const today = new Date();
const localDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

dateInput.min = localDate;

// APPOINTMENT FORM
const appointmentForm = document.getElementById("appointment-form");

appointmentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("patient-name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const department = document.getElementById("department").value;
    const date = document.getElementById("date").value;

    const result = document.getElementById("appointment-result");

    if (!/^[0-9]{10}$/.test(phone)) {
        result.textContent = "Please enter a valid 10-digit phone number.";
        return;
    }

    if (!name || !email || !department || !date) {
        result.textContent = "Please complete all required fields.";
        return;
    }

    if (date < localDate) {
        result.textContent = "Please select a future date.";
        return;
    }

    result.textContent =
        "Thank you, " + name +
        "! Your appointment request has been received for " +
        department + " on " + date +
        ". Please wait for hospital confirmation.";

    appointmentForm.reset();
    dateInput.min = localDate;
});

// CONTACT FORM
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("contact-name").value.trim();

    const result = document.getElementById("contact-result");

    result.textContent =
        "Thank you, " + name +
        "! Your message has been received.";

    contactForm.reset();
});
