const fs = require("fs");
const path = require("path");
const YAML = require("yaml");
const swaggerUi = require("swagger-ui-express");
const listRoutes = require("./routes/list.routes");
const taskRoutes = require("./routes/task.routes");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const authRoutes = require("./routes/auth.routes");
const projectRoutes = require("./routes/project.routes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

const openapi = YAML.parse(fs.readFileSync(path.join(__dirname, "docs", "openapi.yaml"), "utf8"));
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openapi));

app.use("/auth", authRoutes);
app.use("/projects", projectRoutes);
app.use("/lists", listRoutes);
app.use("/tasks", taskRoutes);

app.use(errorHandler);

module.exports = app;