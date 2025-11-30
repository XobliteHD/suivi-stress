const teacherFakeMessages = [
  {
    author: "Étudiant A",
    role: "Étudiant",
    date: "Aujourd'hui, 10:15",
    content: "Je suis très stressé par le projet de fin de semestre."
  },
  {
    author: "Enseignant 1",
    role: "Enseignant",
    date: "Aujourd'hui, 11:02",
    content: "N'hésitez pas à venir me voir en fin de cours pour organiser un planning de travail."
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const forumList = document.getElementById("forumList");
  const forumForm = document.getElementById("forumForm");
  const forumMessageInput = document.getElementById("forumMessage");
  const forumInfo = document.getElementById("forumInfo");

  if (!forumList) return;

  function renderMessages() {
    forumList.innerHTML = "";

    teacherFakeMessages.forEach((msg) => {
      const card = document.createElement("article");
      card.className = "forum-message";

      card.innerHTML = `
        <div class="forum-header">
          <div>
            <div class="forum-author">${msg.author}</div>
            <div class="forum-role">${msg.role}</div>
          </div>
          <div class="forum-date">${msg.date}</div>
        </div>
        <div class="forum-content">${msg.content}</div>
      `;

      forumList.appendChild(card);
    });
  }

  renderMessages();

  if (forumForm && forumMessageInput && forumInfo) {
    forumForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const text = forumMessageInput.value.trim();
      if (!text) return;

      teacherFakeMessages.unshift({
        author: "Moi",
        role: "Enseignant",
        date: "À l'instant",
        content: text
      });

      forumMessageInput.value = "";
      forumInfo.style.display = "block";

      renderMessages();
    });
  }
});
