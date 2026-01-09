import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";

const router = express.Router();

// Registro de usuario
router.post("/register", registerUser);

// Login de usuario
router.post("/login", loginUser);

// Opcional: generar PIN simulado
router.post("/request-pin", (req, res) => {
  const { email } = req.body;
  const pin = Math.floor(100000 + Math.random() * 900000); // 6 dígitos
  console.log(`PIN para ${email}: ${pin}`);
  res.json({ message: "PIN generado (simulado)", pin });
});

export default router;
