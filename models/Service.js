import mongoose from "mongoose";

const ServiceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  duration: { type: Number, required: true }, // duración en minutos
  price: { type: Number, required: true }
});

export default mongoose.model("Service", ServiceSchema);
