require("dotenv").config();
const dns = require("node:dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const app = require("./app");
const connectDB = require("./config/database");

const PORT = process.env.PORT || 4000;

async function startServer() {
  try {
    console.log("\n================================================");
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
      console.log("================================================\n");
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
