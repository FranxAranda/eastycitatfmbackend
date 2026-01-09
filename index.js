import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";

import authRoutes from "./routes/auth.js";
import appointmentRoutes from "./routes/appointments.js";
import serviceRoutes from "./routes/services.js";

dotenv.config();

const app = express();

// Middleware para parsear JSON
app.use(cors());
app.use(express.json());

// Rutas
app.use("/api/auth", authRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/services", serviceRoutes);

// Conexión a MongoDB
const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB conectado");

    app.listen(process.env.PORT || 3000, () =>
      console.log(`Servidor corriendo en puerto ${process.env.PORT || 3000}`)
    );
  } catch (err) {
    console.error("Error al conectar MongoDB:", err);
    process.exit(1);
  }
};

startServer();
