const express = require('express');
const router = express.Router();
const Cita = require('../models/Cita');

// Obtener todas las citas
router.get('/', async (req, res) => {
  try {
    const citas = await Cita.find();
    res.json(citas);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Crear nueva cita
router.post('/', async (req, res) => {
  const nuevaCita = new Cita(req.body);
  try {
    const citaGuardada = await nuevaCita.save();
    res.status(201).json(citaGuardada);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Actualizar cita
router.put('/:id', async (req, res) => {
  try {
    const cita = await Cita.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(cita);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Eliminar cita
router.delete('/:id', async (req, res) => {
  try {
    await Cita.findByIdAndDelete(req.params.id);
    res.json({ message: 'Cita eliminada' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
