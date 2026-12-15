require("dotenv").config();
const app = require("./app");

const PORT = process.env.PORT || 4000;

const server = app.listen(PORT);

server.on("listening", () => {
  console.log(`API démarrée sur http://localhost:${PORT}`);
});

server.on("error", (err) => {
  console.error("Impossible de démarrer :", err.message);
  process.exit(1);
});