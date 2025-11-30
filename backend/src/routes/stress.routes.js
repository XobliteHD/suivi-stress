const express = require("express");
const router = express.Router();
const StressEntry = require("../models/StressEntry");

router.post("/", async (req, res) => {
  try {
    const { identifier, level, mood, comment } = req.body;

    if (!identifier || !level || !mood) {
      return res.status(400).json({
        message: "Identifiant, niveau de stress et humeur sont obligatoires."
      });
    }

    const trimmedId = identifier.trim();
    const levelNumber = Number(level);

    if (Number.isNaN(levelNumber) || levelNumber < 1 || levelNumber > 10) {
      return res.status(400).json({
        message: "Le niveau de stress doit être un nombre entre 1 et 10."
      });
    }

    const lastEntry = await StressEntry.findOne({ identifier: trimmedId })
      .sort({ createdAt: -1 });

    if (lastEntry) {
      const now = new Date();
      const lastTime = new Date(lastEntry.createdAt);

      const twentyFourHoursMs = 24 * 60 * 60 * 1000;
      const nextAllowedTime = new Date(lastTime.getTime() + twentyFourHoursMs);

      if (now < nextAllowedTime) {
        const diffMs = nextAllowedTime.getTime() - now.getTime();
        const hoursLeft = Math.ceil(diffMs / (1000 * 60 * 60));

        return res.status(400).json({
          message:
            "Vous avez déjà saisi votre niveau de stress récemment. " +
            `Prochaine saisie disponible dans environ ${hoursLeft} heure(s).`
        });
      }
    }

    const entry = await StressEntry.create({
      identifier: trimmedId,
      level: levelNumber,
      mood: mood.trim(),
      comment: comment ? comment.trim() : ""
    });

    return res.status(201).json({
      message: "Saisie de stress enregistrée.",
      entry
    });
  } catch (error) {
    console.error("Erreur dans POST /api/stress :", error);
    return res.status(500).json({
      message: "Erreur serveur lors de l'enregistrement du stress."
    });
  }
});

router.get("/:identifier/recent", async (req, res) => {
  try {
    const { identifier } = req.params;

    const entries = await StressEntry.find({ identifier })
      .sort({ createdAt: -1 })
      .limit(30);

    return res.json({ entries });
  } catch (error) {
    console.error("Erreur dans GET /api/stress/:identifier/recent :", error);
    return res.status(500).json({
      message: "Erreur serveur lors de la récupération des données."
    });
  }
});

router.get("/:identifier/recent", async (req, res) => {
  try {
    const { identifier } = req.params;

    const entries = await StressEntry.find({ identifier })
      .sort({ createdAt: -1 })
      .limit(30);

    return res.json({ entries });
  } catch (error) {
    console.error("Erreur dans GET /api/stress/:identifier/recent :", error);
    return res.status(500).json({
      message: "Erreur serveur lors de la récupération des données."
    });
  }
});

module.exports = router;
