const mongoose = require('mongoose');

const citaSchema = new mongoose.Schema({
  usuarioId: { type: String, required: true },
  fecha: { type: Date, required: true },
  servicio: { type: String, required: true },
  estado: { type: String, default: 'pendiente' }
});

module.exports = mongoose.model('Cita', citaSchema);
