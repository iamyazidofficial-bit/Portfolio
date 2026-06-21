
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("contactForm");

    form.addEventListener("submit", function (e) {

        const name = form.elements["name"].value.trim();
        const email = form.elements["email"].value.trim();
        const subject = form.elements["subject"].value.trim();
        const message = form.elements["message"].value.trim();

        const errorBox = document.querySelector(".error-message");

        errorBox.style.display = "none";
        errorBox.innerHTML = "";

        if (name === "") {
            e.preventDefault();
            errorBox.style.display = "block";
            errorBox.innerHTML = "Please enter a valid name. Spaces only are not allowed.";
            return;
        }

        if (email === "") {
            e.preventDefault();
            errorBox.style.display = "block";
            errorBox.innerHTML = "Please enter a valid email. Spaces only are not allowed.";
            return;
        }

        if (subject === "") {
            e.preventDefault();
            errorBox.style.display = "block";
            errorBox.innerHTML = "Please enter a valid subject. Spaces only are not allowed.";
            return;
        }

        if (message === "") {
            e.preventDefault();
            errorBox.style.display = "block";
            errorBox.innerHTML = "Please enter a valid message. Spaces only are not allowed.";
            return;
        }

    });

});