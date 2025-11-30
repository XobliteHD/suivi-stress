const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    status: "ok",
    message: "API SuiviStress opérationnelle",
    timestamp: new Date().toISOString()
  });
});

module.exports = router;