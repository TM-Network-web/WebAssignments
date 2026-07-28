const form = document.getElementById("contactForm");
const emailInput = document.getElementById("email");
const emailMessage = document.getElementById("emailMessage");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = emailInput.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    emailMessage.textContent = "";
    emailMessage.classList.remove("success", "error");

    emailInput.classList.remove("valid-input", "invalid-input");

    if (email === "") {

        emailMessage.textContent = "Email is required.";
        emailMessage.classList.add("error");

        emailInput.classList.add("invalid-input");

    }

    else if (!emailPattern.test(email)) {

        emailMessage.textContent = "Please enter a valid email address.";
        emailMessage.classList.add("error");

        emailInput.classList.add("invalid-input");

    }

    else {

        emailMessage.textContent = "✔ Email validated successfully!";
        emailMessage.classList.add("success");

        emailInput.classList.add("valid-input");

        setTimeout(() => {

            alert("Form Submitted Successfully!");

            form.reset();

            emailMessage.textContent = "";

            emailInput.classList.remove("valid-input");

        }, 800);

    }

});