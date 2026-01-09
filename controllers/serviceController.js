import Service from "../models/Service.js";

// Listar todos los servicios
export const getServices = async (req, res) => {
  const services = await Service.find();
  res.json(services);
};

// Crear un servicio (solo admin)
export const createService = async (req, res) => {
  const { name, description, duration, price } = req.body;
  const service = await Service.create({ name, description, duration, price });
  res.status(201).json(service);
};
