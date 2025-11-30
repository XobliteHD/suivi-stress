const currentUser = {
  fullName: "Étudiant Exemple",
  username: "etu123",
  identifier: "000000",
  email: "etudiant@univ.tn"
};

document.addEventListener("DOMContentLoaded", () => {
  const fullNameSpan = document.getElementById("profileFullName");
  const usernameSpan = document.getElementById("profileUsername");
  const identifierSpan = document.getElementById("profileIdentifier");
  const emailSpan = document.getElementById("profileEmail");
  const initialsDiv = document.getElementById("profileInitials");

  if (fullNameSpan && usernameSpan && identifierSpan && emailSpan) {
    fullNameSpan.textContent = currentUser.fullName;
    usernameSpan.textContent = currentUser.username;
    identifierSpan.textContent = currentUser.identifier;
    emailSpan.textContent = currentUser.email;

    if (initialsDiv) {
      const initials = currentUser.fullName
        .split(" ")
        .filter(Boolean)
        .map(part => part[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
      initialsDiv.textContent = initials || "E";
    }
  }

  const btnEditProfile = document.getElementById("btnEditProfile");
  const btnLogout = document.getElementById("btnLogout");

  if (btnEditProfile) {
    btnEditProfile.addEventListener("click", () => {
      window.location.href = "profile-edit.html";
    });
  }

  if (btnLogout) {
    btnLogout.addEventListener("click", () => {
      window.location.href = "../index.html";
    });
  }


  const usernameForm = document.getElementById("usernameForm");
  const usernameSuccess = document.getElementById("usernameSuccess");

  if (usernameForm) {
    usernameForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const newUsername = document.getElementById("newUsername").value.trim();
      if (!newUsername) return;

      usernameSuccess.style.display = "block";
    });
  }

  const avatarForm = document.getElementById("avatarForm");
  const avatarSuccess = document.getElementById("avatarSuccess");

  if (avatarForm) {
    avatarForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const fileInput = document.getElementById("newAvatar");
      if (!fileInput || !fileInput.files || fileInput.files.length === 0) return;

      avatarSuccess.style.display = "block";
    });
  }

  const passwordForm = document.getElementById("passwordForm");
  const passwordSuccess = document.getElementById("passwordSuccess");

  if (passwordForm) {
    passwordForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const currentPassword = document.getElementById("currentPassword").value.trim();
      const newPassword = document.getElementById("newPassword").value.trim();
      const confirmPassword = document.getElementById("confirmPassword").value.trim();

      if (!currentPassword || !newPassword || !confirmPassword) {
        return;
      }
      if (newPassword !== confirmPassword) {
        return;
      }

      passwordSuccess.style.display = "block";
    });
  }
});
