const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.post("/login", async (req, res) => {
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({
        message: "Identifiant et mot de passe obligatoires."
      });
    }

    const user = await User.findOne({ identifier: identifier.trim() });

    if (!user || user.password !== password) {
      return res.status(401).json({
        message: "Identifiant ou mot de passe incorrect."
      });
    }

    return res.json({
      message: "Connexion réussie",
      user: {
        id: user._id,
        identifier: user.identifier,
        fullName: user.fullName,
        role: user.role,
        email: user.email
      }
    });
  } catch (error) {
    console.error("Erreur dans /api/auth/login :", error);
    return res.status(500).json({
      message: "Erreur serveur lors de la connexion."
    });
  }
});

module.exports = router;