
const form = document.getElementById("registrationForm");

const errorMessage = document.getElementById("errorMessage");
const successMessage = document.getElementById("successMessage");
const nextButton = document.getElementById("nextButton");

function validateForm() {

    let errors = [];

    errorMessage.textContent = "";
    successMessage.textContent = "";

    // Remove previous error highlights
    form.querySelectorAll(".error").forEach(function(field) {
        field.classList.remove("error");
    });

    // Check text, password and date fields
    const inputs = form.querySelectorAll(
        'input[type="text"], input[type="password"], input[type="date"]'
    );

    inputs.forEach(function(input) {

        if (input.value.trim() === "") {
            input.classList.add("error");
            errors.push(input);
        }

    });

    // Check dropdown menus
    const selects = form.querySelectorAll("select");

    selects.forEach(function(select) {

        if (select.value === "") {
            select.classList.add("error");
            errors.push(select);
        }

    });

    // Check gender
    const gender = form.querySelector(
        'input[name="gender"]:checked'
    );

    const genderBox = form.querySelector(".gender");

    if (!gender) {
        genderBox.classList.add("error");
        errors.push(genderBox);
    }

    // Check passwords
    const password = document.getElementById("password");
    const confirm = document.getElementById("confirm");

    if (
        password.value.trim() !== "" &&
        confirm.value.trim() !== "" &&
        password.value !== confirm.value
    ) {
        confirm.classList.add("error");
        errors.push(confirm);
    }

    // Display errors
    if (errors.length > 0) {

        errorMessage.textContent =
            "Please correct all highlighted fields. Total errors: " +
            errors.length;

        if (errors[0].tagName !== "DIV") {
            errors[0].focus();
        }

        return false;
    }

    // Successful validation
    successMessage.textContent =
        "All fields have been completed successfully!";

    return true;
}

// Next button validation
nextButton.addEventListener("click", function() {

    if (validateForm()) {
        alert("Validation successful! You can now proceed.");
    }

});

// Remove highlights when correcting fields
form.querySelectorAll("input, select").forEach(function(field) {

    field.addEventListener("input", function() {
        field.classList.remove("error");
        errorMessage.textContent = "";
        successMessage.textContent = "";
    });

    field.addEventListener("change", function() {
        field.classList.remove("error");

        if (field.name === "gender") {
            form.querySelector(".gender").classList.remove("error");
        }

        errorMessage.textContent = "";
        successMessage.textContent = "";
    });

});
