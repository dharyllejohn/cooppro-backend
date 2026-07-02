// ===========================
// LOGIN
// ===========================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        // Demo Login
        if (email === "admin@cooppro.com" && password === "admin123") {

            alert("Login Successful!");

            window.location.href = "dashboard.html";

        } else {

            alert("Invalid email or password.");

        }

    });

}

// ===========================
// APPLICATION ACTIONS (DEMO)
// ===========================

// Approve Buttons
document.querySelectorAll(".approve-btn").forEach(button => {

    button.addEventListener("click", function () {

        alert("Loan Approved Successfully!");

    });

});

// Reject Buttons
document.querySelectorAll(".reject-btn").forEach(button => {

    button.addEventListener("click", function () {

        alert("Loan Rejected.");

    });

});

// View Buttons
document.querySelectorAll(".view-btn").forEach(button => {

    button.addEventListener("click", function () {

        console.log("Viewing loan details...");

    });

});