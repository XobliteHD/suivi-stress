const adminForumMessages = [
  {
    author: "Étudiant A",
    role: "Étudiant",
    date: "Aujourd'hui, 09:15",
    content: "Je trouve cette période d'examens très difficile à gérer.",
  },
  {
    author: "Enseignant 1",
    role: "Enseignant",
    date: "Aujourd'hui, 10:05",
    content: "N'oubliez pas que des créneaux de suivi sont disponibles le mardi matin.",
  },
  {
    author: "Administration",
    role: "Administrateur",
    date: "Hier, 16:30",
    content: "Un atelier de gestion du stress aura lieu la semaine prochaine.",
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("adminForumList");
  const form = document.getElementById("adminForumForm");
  const textarea = document.getElementById("adminForumMessage");
  const info = document.getElementById("adminForumInfo");

  if (!list) return;

  function renderMessages() {
    list.innerHTML = "";

    adminForumMessages.forEach((msg, index) => {
      const card = document.createElement("article");
      card.className = "admin-forum-message";

      card.innerHTML = `
        <div class="admin-forum-header">
          <div>
            <div class="admin-forum-author">${msg.author} (${msg.role})</div>
            <div class="admin-forum-meta">${msg.date}</div>
          </div>
          <button type="button" class="btn-link-danger" data-index="${index}">
            Supprimer
          </button>
        </div>
        <div class="admin-forum-content">${msg.content}</div>
      `;

      list.appendChild(card);
    });
  }

  renderMessages();

  if (form && textarea && info) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const text = textarea.value.trim();
      if (!text) return;

      adminForumMessages.unshift({
        author: "Administration",
        role: "Administrateur",
        date: "À l'instant",
        content: text
      });

      textarea.value = "";
      info.style.display = "block";
      renderMessages();
    });
  }

  list.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof HTMLElement)) return;
    if (!target.matches("button.btn-link-danger")) return;

    const index = parseInt(target.getAttribute("data-index"), 10);
    if (isNaN(index)) return;

    adminForumMessages.splice(index, 1);
    renderMessages();
  });
});
