import mongoose from "mongoose";

const AppointmentSchema = new mongoose.Schema({
  
  user: { type: String, required: true },     
  service: { type: String, required: true },  
  
  date: { type: Date, required: true },
  status: { type: String, enum: ["scheduled","cancelled", "pendiente"], default: "scheduled" }
});

export default mongoose.model("Appointment", AppointmentSchema);