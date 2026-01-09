import Appointment from "../models/Appointment.js";

// Crear cita
export const createAppointment = async (req, res) => {
  try {
    const { service, date, user } = req.body;

    const appointment = await Appointment.create({
      user: user, 
      service,
      date
    });
    
    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Listar citas con FILTRO OPCIONAL
export const getAppointments = async (req, res) => {
  try {
    const { user } = req.query;
    
    let filtro = {};
    
    if (user) {
      filtro = { user: user };
    }

    const appointments = await Appointment.find(filtro);
    
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Cancelar cita (cambiar estado)
export const cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ message: "Cita no encontrada" });

    appointment.status = "cancelled";
    await appointment.save();
    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 👇 NUEVA FUNCIÓN: ELIMINAR CITA DE LA BASE DE DATOS
export const deleteAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Busca por ID y elimina el documento definitivamente
    await Appointment.findByIdAndDelete(id);
    
    res.json({ message: "Cita eliminada correctamente" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};