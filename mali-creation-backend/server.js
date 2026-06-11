require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const galleryRoutes = require("./routes/galleryRoutes");
const contactRoutes = require("./routes/contactRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("Mali Creation Backend API is running");
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Mali Creation Backend API is healthy",
  });
});

const PORT = process.env.PORT || 5000;
let server;
const keepAlive = setInterval(() => {}, 1000 * 60 * 60);

const listen = (host) => {
  return new Promise((resolve, reject) => {
    const nextServer = app.listen(PORT, host);

    nextServer.once("listening", () => {
      resolve(nextServer);
    });

    nextServer.once("error", (error) => {
      reject(error);
    });
  });
};

const startServer = async () => {
  try {
    await connectDB();

    try {
      server = await listen("0.0.0.0");
      console.log(`Server running on http://localhost:${PORT}`);
      console.log(`Server also available on http://127.0.0.1:${PORT}`);
    } catch (error) {
      if (error.code !== "EACCES") {
        throw error;
      }

      console.warn(
        `Could not bind to 0.0.0.0:${PORT}; falling back to 127.0.0.1:${PORT}`
      );
      server = await listen("127.0.0.1");
      console.log(`Server running on http://localhost:${PORT}`);
      console.log(`Server also available on http://127.0.0.1:${PORT}`);
    }

    server.on("error", (error) => {
      console.error("Express server error:", error.message);
      process.exit(1);
    });

    server.on("close", () => {
      console.error("Express server closed unexpectedly");
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

process.on("SIGINT", () => {
  clearInterval(keepAlive);

  if (server) {
    server.close(() => {
      console.log("Server stopped");
      process.exit(0);
    });
    return;
  }

  process.exit(0);
});

process.on("SIGTERM", () => {
  clearInterval(keepAlive);

  if (server) {
    server.close(() => {
      console.log("Server stopped");
      process.exit(0);
    });
    return;
  }

  process.exit(0);
});

startServer();
