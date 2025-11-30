const fakeAdminAlerts = [
  {
    name: "Étudiant 1",
    id: "000001",
    stressLevel: 9,
    date: "Aujourd'hui, 09:30",
    info: "Niveaux de stress très élevés depuis 3 jours."
  },
  {
    name: "Étudiant 2",
    id: "000045",
    stressLevel: 8,
    date: "Hier, 16:10",
    info: "Stress élevé et commentaires évoquant une grande fatigue."
  },
  {
    name: "Étudiant 3",
    id: "000078",
    stressLevel: 10,
    date: "Hier, 11:50",
    info: "Stress maximal, recommandation de prise de contact rapide."
  }
];

const adminStudentsStress = [
  {
    id: "000000",
    name: "Étudiant Exemple 1",
    lastStress: 7,
    avgStress: 6.3,
    history: [5, 7, 6, 8, 7, 5, 6]
  },
  {
    id: "000001",
    name: "Étudiant Exemple 2",
    lastStress: 5,
    avgStress: 5.4,
    history: [4, 5, 6, 5, 5, 4, 5]
  },
  {
    id: "000002",
    name: "Étudiant Exemple 3",
    lastStress: 8,
    avgStress: 7.2,
    history: [7, 8, 7, 8, 7, 7, 8]
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const statStudents = document.getElementById("statStudents");
  const statTeachers = document.getElementById("statTeachers");
  const statAvgStress = document.getElementById("statAvgStress");
  const statCritical = document.getElementById("statCritical");

  if (statStudents) statStudents.textContent = "120";
  if (statTeachers) statTeachers.textContent = "15";
  if (statAvgStress) statAvgStress.textContent = "6.2 / 10";
  if (statCritical) statCritical.textContent = String(fakeAdminAlerts.length);

  const stressChartCanvas = document.getElementById("adminStressChart");
  const distributionChartCanvas = document.getElementById("adminDistributionChart");

  if (typeof Chart !== "undefined" && stressChartCanvas && distributionChartCanvas) {
    const ctxStress = stressChartCanvas.getContext("2d");
    const ctxDist = distributionChartCanvas.getContext("2d");

    const labelsDays = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
    const avgStressData = [5.8, 6.1, 6.5, 6.3, 6.7, 5.9, 6.0];

    new Chart(ctxStress, {
      type: "line",
      data: {
        labels: labelsDays,
        datasets: [
          {
            label: "Stress moyen",
            data: avgStressData,
            tension: 0.3,
            fill: false,
            borderColor: "rgba(249, 115, 22, 1)",
            backgroundColor: "rgba(249, 115, 22, 1)",
            pointRadius: 4,
            pointHoverRadius: 5
          }
        ]
      },
      options: {
        scales: {
          y: {
            min: 0,
            max: 10,
            ticks: {
              stepSize: 1
            },
            title: {
              display: true,
              text: "Stress (1 à 10)"
            }
          }
        }
      }
    });

    const rangeLabels = ["1-3", "4-6", "7-8", "9-10"];
    const rangeData = [20, 60, 30, 10];

    new Chart(ctxDist, {
      type: "bar",
      data: {
        labels: rangeLabels,
        datasets: [
          {
            label: "Nombre d'étudiants",
            data: rangeData,
            backgroundColor: [
              "rgba(59, 130, 246, 0.9)",
              "rgba(96, 165, 250, 0.9)",
              "rgba(248, 113, 113, 0.9)",
              "rgba(239, 68, 68, 0.9)"
            ]
          }
        ]
      },
      options: {
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              stepSize: 10
            }
          }
        },
        plugins: {
          legend: {
            display: false
          }
        }
      }
    });
  }

  const adminStudentsTableBody = document.getElementById("adminStudentsTableBody");
  const searchForm = document.getElementById("adminStudentSearchForm");
  const searchError = document.getElementById("adminStudentSearchError");
  const detailBlock = document.getElementById("adminStudentDetail");

  const stFullName = document.getElementById("adminStFullName");
  const stIdentifier = document.getElementById("adminStIdentifier");
  const stLastStress = document.getElementById("adminStLastStress");
  const studentChartCanvas = document.getElementById("adminStudentStressChart");

  let studentChartInstance = null;

  function renderStudentsTable() {
    if (!adminStudentsTableBody) return;

    adminStudentsTableBody.innerHTML = "";

    adminStudentsStress.forEach((st) => {
      const tr = document.createElement("tr");

      tr.innerHTML = `
        <td>${st.name}</td>
        <td>${st.id}</td>
        <td>${st.lastStress} / 10</td>
        <td>${st.avgStress.toFixed(1)} / 10</td>
      `;

      adminStudentsTableBody.appendChild(tr);
    });
  }

  renderStudentsTable();

  if (searchForm && searchError && detailBlock && studentChartCanvas) {
    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const input = document.getElementById("adminStudentId");
      const id = input.value.trim();
      if (!id) {
        searchError.textContent = "Veuillez saisir un identifiant.";
        searchError.style.display = "block";
        detailBlock.style.display = "none";
        return;
      }

      const student = adminStudentsStress.find((s) => s.id === id);

      if (!student) {
        searchError.textContent = "Étudiant introuvable (simulation).";
        searchError.style.display = "block";
        detailBlock.style.display = "none";
        return;
      }

      searchError.style.display = "none";
      detailBlock.style.display = "block";

      if (stFullName) stFullName.textContent = student.name;
      if (stIdentifier) stIdentifier.textContent = student.id;
      if (stLastStress) stLastStress.textContent = `${student.lastStress} / 10`;

      if (typeof Chart !== "undefined") {
        const ctx = studentChartCanvas.getContext("2d");
        const labels = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

        if (studentChartInstance) {
          studentChartInstance.destroy();
        }

        studentChartInstance = new Chart(ctx, {
          type: "line",
          data: {
            labels: labels,
            datasets: [
              {
                label: "Niveau de stress",
                data: student.history,
                tension: 0.3,
                fill: false,
                borderColor: "rgba(249, 115, 22, 1)",
                backgroundColor: "rgba(249, 115, 22, 1)",
                pointRadius: 4,
                pointHoverRadius: 5
              }
            ]
          },
          options: {
            scales: {
              y: {
                min: 0,
                max: 10,
                ticks: {
                  stepSize: 1
                },
                title: {
                  display: true,
                  text: "Stress (1 à 10)"
                }
              }
            }
          }
        });
      }
    });
  }

  const alertsContainer = document.getElementById("adminAlertsList");

  if (alertsContainer) {
    alertsContainer.innerHTML = "";

    fakeAdminAlerts.forEach((alert) => {
      const card = document.createElement("article");
      card.className = "admin-alert-card";

      card.innerHTML = `
        <div class="admin-alert-header">
          <div>
            <div class="admin-alert-name">${alert.name} (${alert.id})</div>
            <div class="admin-alert-info">${alert.info}</div>
          </div>
          <div class="admin-alert-level">
            Stress : ${alert.stressLevel} / 10<br>
            <span class="admin-alert-date">${alert.date}</span>
          </div>
        </div>
      `;

      alertsContainer.appendChild(card);
    });
  }
});
