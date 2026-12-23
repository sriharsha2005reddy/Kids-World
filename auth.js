
// Registration

let registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let password = document.getElementById("password").value;
        let confirmPassword = document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        let users = JSON.parse(localStorage.getItem("users")) || [];

        let existingUser = users.find(user => user.email === email);

        if (existingUser) {
            alert("Email already registered!");
            return;
        }

        let user = {
            name: name,
            email: email,
            password: password
        };

        users.push(user);

        localStorage.setItem("users", JSON.stringify(users));

        alert("Registration successful!");

        window.location.href = "login.html";

    });

}


// Login

let loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let email = document.getElementById("loginEmail").value;
        let password = document.getElementById("loginPassword").value;

        let users = JSON.parse(localStorage.getItem("users")) || [];

        let validUser = users.find(user =>
            user.email === email && user.password === password
        );

        if (validUser) {

            localStorage.setItem("currentUser", JSON.stringify(validUser));

            alert("Login successful! Welcome " + validUser.name);

            window.location.href = "home.html";

        } else {

            alert("Invalid email or password!");

        }

    });

}


// Logout

function logout() {

    localStorage.removeItem("currentUser");

    window.location.href = "login.html";

}
