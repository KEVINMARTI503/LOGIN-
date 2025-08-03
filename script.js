document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    // Simulación de usuario y contraseña correctos
    if (username === "admin" && password === "1234") {
        message.style.color = "green";
        message.textContent = "Inicio de sesión exitoso";
    } else {
        message.style.color = "red";
        message.textContent = "Usuario o contraseña incorrectos";
    }
});
