const express = require("express");
const cors = require("cors");

const taskRoutes = require("./routes/task.routes");
const userRoutes = require("./routes/user.routes");

const app = express();

const corsOptions = {
  origin: [
    "http://localhost:5173",
    "https://task-manager-web-app-sage.vercel.app",
  ],
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));

app.use(express.json());

app.use("/users", userRoutes);
app.use("/tasks", taskRoutes);

app.get("/", (request, response) => {
  return response.send("<h1>Server is running</h1>");
});

app.get("/health", (request, response) => {
  return response.send("<h1>Health Checking: Server is running</h1>");
});

module.exports = app;
