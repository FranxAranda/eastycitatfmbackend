import express from "express";
import {
  createAppointment,
  getAppointments,
  cancelAppointment,
  deleteAppointment // 👈 IMPORTANTE: Añadimos la importación
} from "../controllers/appointmentController.js";
// import { protect } from "../middleware/authMiddleware.js"; // (Comentado si no lo usas aún)

const router = express.Router();

// Rutas
router.post("/", createAppointment);
router.get("/", getAppointments);
router.patch("/:id/cancel", cancelAppointment);

// 👇 IMPORTANTE: Esta es la ruta que te faltaba para el error 404
router.delete("/:id", deleteAppointment);

export default router;