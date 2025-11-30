document.addEventListener("DOMContentLoaded", () => {
  let currentUser = null;
  const rawUser = localStorage.getItem("currentUser");
  if (rawUser) {
    try {
      currentUser = JSON.parse(rawUser);
    } catch (e) {
      console.error("Impossible de parser currentUser :", e);
    }
  }

  const stressForm = document.getElementById("stressForm");
  const stressSuccess = document.getElementById("stressSuccess");
  const stressError = document.getElementById("stressError");

  if (stressForm) {
    if (stressSuccess) stressSuccess.style.display = "none";
    if (stressError) stressError.style.display = "none";

    stressForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const levelInput = document.getElementById("stressLevel");
      const moodSelect = document.getElementById("mood");
      const commentInput = document.getElementById("comment");

      const level = levelInput.value.trim();
      const mood = moodSelect.value;
      const comment = commentInput.value.trim();

      if (!level || !mood) {
        if (stressError) {
          stressError.textContent = "Veuillez saisir un niveau de stress et une humeur.";
          stressError.style.display = "block";
        }
        return;
      }

      if (!currentUser || !currentUser.identifier) {
        if (stressError) {
          stressError.textContent = "Utilisateur non identifié. Veuillez vous reconnecter.";
          stressError.style.display = "block";
        }
        return;
      }

      try {
        if (stressError) stressError.style.display = "none";

        const response = await fetch("http://localhost:4000/api/stress", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            identifier: currentUser.identifier,
            level,
            mood,
            comment
          })
        });

        const data = await response.json();

        if (!response.ok) {
          if (stressError) {
            stressError.textContent = data.message || "Erreur lors de l'enregistrement.";
            stressError.style.display = "block";
          }
          return;
        }

        if (stressSuccess) {
          stressSuccess.textContent = "Votre niveau de stress a été enregistré.";
          stressSuccess.style.display = "block";
        }

      } catch (error) {
        console.error("Erreur lors de l'appel à /api/stress :", error);
        if (stressError) {
          stressError.textContent = "Erreur réseau. Vérifiez que le serveur est démarré.";
          stressError.style.display = "block";
        }
      }
    });
  }

  const stressChartCanvas = document.getElementById("stressChart");
  const moodChartCanvas = document.getElementById("moodChart");

  if (
    typeof Chart !== "undefined" &&
    stressChartCanvas &&
    moodChartCanvas
  ) {
    if (!currentUser || !currentUser.identifier) {
      console.warn("Aucun utilisateur trouvé, affichage de statistiques fictives.");
      renderFakeCharts(stressChartCanvas, moodChartCanvas);
    } else {
      loadRealCharts(currentUser.identifier, stressChartCanvas, moodChartCanvas)
        .catch((err) => {
          console.error("Erreur lors du chargement des statistiques réelles :", err);
          renderFakeCharts(stressChartCanvas, moodChartCanvas);
        });
    }
  }
});


function renderFakeCharts(stressCanvas, moodCanvas) {
  const labels = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
  const stressData = [4, 6, 5, 7, 6, 3, 4];

  const stressCtx = stressCanvas.getContext("2d");
  new Chart(stressCtx, {
    type: "line",
    data: {
      labels: labels,
      datasets: [
        {
          label: "Niveau de stress (données simulées)",
          data: stressData,
          tension: 0.3,
          fill: false,
          borderColor: "rgba(59, 130, 246, 1)",
          backgroundColor: "rgba(59, 130, 246, 1)",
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

  const moodLabels = ["Calme", "Fatigué", "Anxieux", "Triste", "Irrité"];
  const moodData = [5, 3, 7, 2, 4];

  const moodCtx = moodCanvas.getContext("2d");
  new Chart(moodCtx, {
    type: "doughnut",
    data: {
      labels: moodLabels,
      datasets: [
        {
          data: moodData,
          backgroundColor: [
            "rgba(59, 130, 246, 0.9)",
            "rgba(96, 165, 250, 0.9)",
            "rgba(248, 113, 113, 0.9)",
            "rgba(251, 191, 36, 0.9)",
            "rgba(52, 211, 153, 0.9)"
          ]
        }
      ]
    },
    options: {
      plugins: {
        legend: {
          position: "bottom"
        }
      }
    }
  });
}

async function loadRealCharts(identifier, stressCanvas, moodCanvas) {
  const url = `http://localhost:4000/api/stress/${encodeURIComponent(
    identifier
  )}/recent`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Réponse non valide de l'API statistiques.");
  }

  const data = await response.json();
  const entries = data.entries || [];

  if (!entries.length) {
    console.warn("Aucune saisie trouvée pour cet utilisateur, utilisation des données fictives.");
    renderFakeCharts(stressCanvas, moodCanvas);
    return;
  }

  entries.sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );

  const lastEntries = entries.slice(-7);

  const labels = lastEntries.map((e) => {
    const d = new Date(e.createdAt);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    return `${day}/${month}`;
  });

  const stressData = lastEntries.map((e) => e.level);

  const moodCounts = {};
  entries.forEach((e) => {
    const mood = e.mood || "Inconnu";
    moodCounts[mood] = (moodCounts[mood] || 0) + 1;
  });

  const moodLabels = Object.keys(moodCounts);
  const moodData = Object.values(moodCounts);

  const baseColors = [
    "rgba(59, 130, 246, 0.9)",
    "rgba(96, 165, 250, 0.9)",
    "rgba(248, 113, 113, 0.9)",
    "rgba(251, 191, 36, 0.9)",
    "rgba(52, 211, 153, 0.9)",
    "rgba(129, 140, 248, 0.9)"
  ];
  const moodColors = moodLabels.map((_, i) => baseColors[i % baseColors.length]);

  const stressCtx = stressCanvas.getContext("2d");
  new Chart(stressCtx, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "Niveau de stress (dernières saisies)",
          data: stressData,
          tension: 0.3,
          fill: false,
          borderColor: "rgba(59, 130, 246, 1)",
          backgroundColor: "rgba(59, 130, 246, 1)",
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

  const moodCtx = moodCanvas.getContext("2d");
  new Chart(moodCtx, {
    type: "doughnut",
    data: {
      labels: moodLabels,
      datasets: [
        {
          data: moodData,
          backgroundColor: moodColors
        }
      ]
    },
    options: {
      plugins: {
        legend: {
          position: "bottom"
        }
      }
    }
  });
}
