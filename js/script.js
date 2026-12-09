/*
Name: Dania Idrees
Registration Number: 325129
Project: Green Leaf Organic Market
Order Form Validation
*/

// FUNCTION: one function for every field
function showError(input, message) {
    const error = document.querySelector(`#${input.id}Error`);
    error.textContent = message;
    input.classList.add("is-invalid");
    input.setAttribute("aria-invalid", "true");
}

// FUNCTION: remove old messages before checking again
function clearErrors() {
    document.querySelectorAll(".error").forEach((e) => {
        e.textContent = "";
    });

    document.querySelectorAll(".is-invalid").forEach((i) => {
        i.classList.remove("is-invalid");
        i.removeAttribute("aria-invalid");
    });
}

const form = document.querySelector("#orderForm");

if (form) {
    // DOM: find every field
    const nameInput = document.querySelector("#name");
    const emailInput = document.querySelector("#email");
    const quantityInput = document.querySelector("#quantity");
    const success = document.querySelector("#successMessage");

    // EVENT: when the user presses "Place Order"
    form.addEventListener("submit", (event) => {
        let hasErrors = false;
        clearErrors();
        success.hidden = true;

        // NAME: check if the name is empty
        if (nameInput.value.trim() === "") {
            showError(nameInput, "Enter your full name");
            hasErrors = true;
        }

        // EMAIL: check the email format
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(emailInput.value.trim())) {
            showError(emailInput, "Enter a valid email address");
            hasErrors = true;
        }

        // QUANTITY: must be at least 1
        if (quantityInput.value === "" || Number(quantityInput.value) < 1) {
            showError(quantityInput, "Enter a quantity of at least 1");
            hasErrors = true;
        }

        if (hasErrors) {
            event.preventDefault();
        } else {
            event.preventDefault();
            success.textContent = "Thank you! Your order has been placed successfully.";
            success.hidden = false;
        }
    });
}