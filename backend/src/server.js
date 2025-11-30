require("dotenv").config();

const app = require("./app");
const { connectToDatabase } = require("./config/db");

const PORT = process.env.PORT || 4000;

async function startServer() {
  await connectToDatabase();

  app.listen(PORT, () => {
    console.log(`🚀 Backend SuiviStress démarré sur le port ${PORT}`);
  });
}

startServer();