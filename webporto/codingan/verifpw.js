const validUsername = "admin";
const validPassword = "12345";

const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const user = document.getElementById("username").value;
  const pw = document.getElementById("pw").value;

  if (user === validUsername && pw === validPassword) {
    message.style.color = "green";
    message.textContent = "Login berhasil! Selamat datang, " + user;
    window.location.href = "frontpage.html";
    // window.location.href = "dashboard.html";
  } else {
    message.style.color = "red";
    message.textContent = "Username atau password salah!";
  }
});