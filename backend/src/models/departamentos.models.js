import mongoose from "mongoose";



const departamentoSchema = new mongoose.Schema({
     nombre: {
      type: String,
      required: true,
      unique: true
     },
     descripcion: {
      type: String
     }
});


export const departamentoModel = mongoose.model("departamentos", departamentoSchema);