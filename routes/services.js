import express from "express";
import { getServices, createService } from "../controllers/serviceController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getServices); // cualquier usuario puede ver servicios
router.post("/", protect, createService); // solo usuarios autenticados (puedes agregar rol admin más adelante)

export default router;
