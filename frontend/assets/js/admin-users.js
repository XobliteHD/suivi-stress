const fakeUsers = [
  {
    role: "student",
    fullName: "Étudiant Exemple 1",
    identifier: "000000",
    email: "etudiant1@univ.tn"
  },
  {
    role: "student",
    fullName: "Étudiant Exemple 2",
    identifier: "000001",
    email: "etudiant2@univ.tn"
  },
  {
    role: "teacher",
    fullName: "Enseignant Exemple",
    identifier: "800000",
    email: "enseignant@univ.tn"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const userForm = document.getElementById("userForm");
  const userFormInfo = document.getElementById("userFormInfo");
  const usersTableBody = document.getElementById("usersTableBody");

  if (!usersTableBody) return;

  function renderUsers() {
    usersTableBody.innerHTML = "";

    fakeUsers.forEach((user) => {
      const tr = document.createElement("tr");

      const roleLabel = user.role === "student" ? "Étudiant" : "Enseignant";

      tr.innerHTML = `
        <td>${roleLabel}</td>
        <td>${user.fullName}</td>
        <td>${user.identifier}</td>
        <td>${user.email || ""}</td>
      `;

      usersTableBody.appendChild(tr);
    });
  }

  renderUsers();

  if (userForm && userFormInfo) {
    userForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const role = document.getElementById("userRole").value;
      const fullName = document.getElementById("userFullName").value.trim();
      const identifier = document.getElementById("userIdentifier").value.trim();
      const email = document.getElementById("userEmail").value.trim();
      const password = document.getElementById("userPassword").value.trim();

      if (!role || !fullName || !identifier || !password) {
        return;
      }

      fakeUsers.push({
        role,
        fullName,
        identifier,
        email
      });

      renderUsers();
      userFormInfo.style.display = "block";
    });
  }
});
