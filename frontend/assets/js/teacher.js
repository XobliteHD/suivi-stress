document.addEventListener("DOMContentLoaded", () => {
  const searchForm = document.getElementById("searchForm");
  const searchError = document.getElementById("searchError");
  const studentResult = document.getElementById("studentResult");

  const stFullName = document.getElementById("stFullName");
  const stIdentifier = document.getElementById("stIdentifier");
  const stLastStress = document.getElementById("stLastStress");

  const reportForm = document.getElementById("reportForm");
  const reportInfo = document.getElementById("reportInfo");

  let stressChartInstance = null;

  if (searchForm && studentResult) {
    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const idInput = document.getElementById("studentId");
      const id = idInput.value.trim();

      if (!id) {
        searchError.textContent = "Veuillez saisir un identifiant.";
        searchError.style.display = "block";
        studentResult.style.display = "none";
        return;
      }

      if (id === "000000") {
        searchError.style.display = "none";
        studentResult.style.display = "block";

        if (stFullName && stIdentifier && stLastStress) {
          stFullName.textContent = "Étudiant Exemple";
          stIdentifier.textContent = id;
          stLastStress.textContent = "7 / 10";
        }

        const canvas = document.getElementById("teacherStressChart");
        if (canvas && typeof Chart !== "undefined") {
          const ctx = canvas.getContext("2d");

          const labels = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
          const stressData = [5, 7, 6, 8, 7, 5, 6];

          if (stressChartInstance) {
            stressChartInstance.destroy();
          }

          stressChartInstance = new Chart(ctx, {
            type: "line",
            data: {
              labels: labels,
              datasets: [
                {
                  label: "Niveau de stress",
                  data: stressData,
                  tension: 0.3,
                  fill: false,
                  borderColor: "rgba(16, 185, 129, 1)",
                  backgroundColor: "rgba(16, 185, 129, 1)",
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
      } else {
        studentResult.style.display = "none";
        searchError.textContent = "Étudiant introuvable (simulation).";
        searchError.style.display = "block";
      }
    });
  }

  if (reportForm && reportInfo) {
    reportForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const textArea = document.getElementById("reportText");
      const text = textArea.value.trim();

      if (!text) {
        return;
      }

      reportInfo.style.display = "block";
    });
  }
});
