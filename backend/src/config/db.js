const mongoose = require("mongoose");

async function connectToDatabase() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.error("MONGODB_URI non défini dans le fichier .env");
    process.exit(1);
  }

  try {
    await mongoose.connect(uri);
    console.log("✅ Connecté à MongoDB (SuiviStressDB)");
  } catch (error) {
    console.error("❌ Erreur de connexion à MongoDB :", error.message);
    process.exit(1);
  }
}

module.exports = {
  connectToDatabase
};