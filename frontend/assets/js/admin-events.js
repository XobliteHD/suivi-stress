const fakeEvents = [
  {
    title: "Atelier de gestion du stress",
    date: "2025-12-12",
    location: "Salle B12",
    description: "Séance de 1h pour découvrir des techniques de respiration et de relaxation.",
    published: true
  },
  {
    title: "Groupe de parole",
    date: "2025-12-18",
    location: "Salle des conférences",
    description: "Moment d'échange entre étudiants sur les difficultés du semestre.",
    published: true
  },
  {
    title: "Séance de sport douce",
    date: "2025-12-20",
    location: "Gymnase",
    description: "Activité physique modérée pour se détendre après les cours.",
    published: false
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const eventForm = document.getElementById("eventForm");
  const eventFormInfo = document.getElementById("eventFormInfo");
  const eventsTableBody = document.getElementById("eventsTableBody");

  if (!eventsTableBody) return;

  function formatDateForDisplay(isoDate) {
    if (!isoDate) return "";
    const [year, month, day] = isoDate.split("-");
    return `${day}/${month}/${year}`;
  }

  function renderEvents() {
    eventsTableBody.innerHTML = "";

    fakeEvents.forEach((ev, index) => {
      const tr = document.createElement("tr");

      const statusClass = ev.published ? "published" : "draft";
      const statusLabel = ev.published ? "Publié" : "Brouillon";

      tr.innerHTML = `
        <td>${ev.title}</td>
        <td>${formatDateForDisplay(ev.date)}</td>
        <td>${ev.location || ""}</td>
        <td>
          <span class="admin-event-status ${statusClass}">${statusLabel}</span>
        </td>
        <td>
          <button type="button" class="btn-link" data-index="${index}" data-action="toggle">
            Basculer statut
          </button>
          |
          <button type="button" class="btn-link" data-index="${index}" data-action="delete">
            Supprimer
          </button>
        </td>
      `;

      eventsTableBody.appendChild(tr);
    });
  }

  renderEvents();

  if (eventForm && eventFormInfo) {
    eventForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const title = document.getElementById("eventTitle").value.trim();
      const date = document.getElementById("eventDate").value;
      const location = document.getElementById("eventLocation").value.trim();
      const description = document.getElementById("eventDescription").value.trim();

      if (!title || !date) {
        return;
      }

      fakeEvents.push({
        title,
        date,
        location,
        description,
        published: true
      });

      renderEvents();
      eventFormInfo.style.display = "block";
    });
  }

  eventsTableBody.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof HTMLElement)) return;
    if (!target.matches("button[data-action]")) return;

    const index = parseInt(target.getAttribute("data-index"), 10);
    const action = target.getAttribute("data-action");

    if (isNaN(index) || !action) return;

    if (action === "toggle") {
      fakeEvents[index].published = !fakeEvents[index].published;
      renderEvents();
    }

    if (action === "delete") {
      fakeEvents.splice(index, 1);
      renderEvents();
    }
  });
});
