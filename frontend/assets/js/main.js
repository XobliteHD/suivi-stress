document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const loginError = document.getElementById("loginError");

  if (!loginForm) {
    return;
  }

  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const identifierInput = document.getElementById("identifier");
    const passwordInput = document.getElementById("password");

    const identifier = identifierInput.value.trim();
    const password = passwordInput.value.trim();

    if (!identifier || !password) {
      loginError.textContent = "Veuillez remplir tous les champs.";
      loginError.style.display = "block";
      return;
    }

    try {
      loginError.style.display = "none";

      const response = await fetch("http://localhost:4000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ identifier, password })
      });

      const data = await response.json();

      if (!response.ok) {
        loginError.textContent = data.message || "Erreur de connexion.";
        loginError.style.display = "block";
        return;
      }

      const user = data.user;

      localStorage.setItem("currentUser", JSON.stringify(user));

      if (user.role === "student") {
        window.location.href = "student/dashboard.html";
      } else if (user.role === "teacher") {
        window.location.href = "teacher/dashboard.html";
      } else if (user.role === "admin") {
        window.location.href = "admin/dashboard.html";
      } else {
        loginError.textContent = "Rôle utilisateur inconnu.";
        loginError.style.display = "block";
      }
    } catch (error) {
      console.error("Erreur lors de la connexion :", error);
      loginError.textContent =
        "Erreur réseau. Vérifiez que le serveur backend est démarré.";
      loginError.style.display = "block";
    }
  });
});
