const fakeMessages = [
  {
    author: "Étudiant A",
    role: "Étudiant",
    date: "Aujourd'hui, 10:15",
    content: "Je me sens très stressé par les examens de la semaine prochaine.\nComment vous organisez-vous pour réviser ?"
  },
  {
    author: "Étudiant B",
    role: "Étudiant",
    date: "Hier, 18:42",
    content: "Astuce qui m'aide : faire des pauses régulières de 5 minutes toutes les 45 minutes."
  },
  {
    author: "Étudiant C",
    role: "Étudiant",
    date: "Hier, 14:20",
    content: "Le groupe de parole m'a beaucoup aidé à relativiser certaines situations."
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

    fakeMessages.forEach((msg) => {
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

      fakeMessages.unshift({
        author: "Moi",
        role: "Étudiant",
        date: "À l'instant",
        content: text
      });

      forumMessageInput.value = "";
      forumInfo.style.display = "block";

      renderMessages();
    });
  }
});
