const express = require("express");
const cors = require("cors");
const swaggerUI = require("swagger-ui-express");
const YAML = require("yamljs");

const authRoutes = require("./routes/auth.routes");
const taskRoutes = require("./routes/task.routes");


const app = express();

app.use(cors());
app.use(express.json());

const swaggerDocument = YAML.load("swagger.yaml");
app.use("/docs", swaggerUI.serve, swaggerUI.setup(swaggerDocument));

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tasks", taskRoutes);


app.get("/", (req, res) => {
  res.send("API is running");
});

module.exports = app;
