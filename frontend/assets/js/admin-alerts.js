const adminAlertsData = [
  {
    id: "000001",
    name: "Étudiant 1",
    stressLevel: 9,
    date: "Aujourd'hui, 09:30",
    info: "Niveaux de stress très élevés depuis 3 jours.",
    handled: false
  },
  {
    id: "000045",
    name: "Étudiant 2",
    stressLevel: 8,
    date: "Hier, 16:10",
    info: "Stress élevé et commentaires évoquant une grande fatigue.",
    handled: false
  },
  {
    id: "000078",
    name: "Étudiant 3",
    stressLevel: 10,
    date: "Hier, 11:50",
    info: "Stress maximal, recommandation de prise de contact rapide.",
    handled: true
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("alertsList");
  if (!list) return;

  function renderAlerts() {
    list.innerHTML = "";

    adminAlertsData.forEach((alert, index) => {
      const card = document.createElement("article");
      card.className = "admin-alert-card";

      const statusText = alert.handled ? "Traitée" : "À traiter";
      const statusColor = alert.handled ? "#16a34a" : "#b91c1c";

      card.innerHTML = `
        <div class="admin-alert-header">
          <div>
            <div class="admin-alert-name">${alert.name} (${alert.id})</div>
            <div class="admin-alert-info">${alert.info}</div>
          </div>
          <div class="admin-alert-level">
            Stress : ${alert.stressLevel} / 10<br>
            <span class="admin-alert-date">${alert.date}</span><br>
            <span style="color:${statusColor}; font-weight:600; font-size:0.8rem;">
              ${statusText}
            </span>
          </div>
        </div>
        <div style="margin-top:0.4rem;">
          <button type="button" class="btn-link" data-index="${index}" data-action="toggle">
            Basculer l'état (traitée / à traiter)
          </button>
        </div>
      `;

      list.appendChild(card);
    });
  }

  renderAlerts();

  list.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof HTMLElement)) return;
    if (!target.matches("button[data-action='toggle']")) return;

    const index = parseInt(target.getAttribute("data-index"), 10);
    if (isNaN(index)) return;

    adminAlertsData[index].handled = !adminAlertsData[index].handled;
    renderAlerts();
  });
});
