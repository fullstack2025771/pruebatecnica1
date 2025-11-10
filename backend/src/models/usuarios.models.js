import mongoose, { Mongoose } from "mongoose";



const usuarioSchema = new mongoose.Schema({

    nombre: {
        type: String,
        required: true
    },
    primerApellido: {
        type:String,
        required: true
    },
    segundoApellido: {
        type:String,
        required: true
    },
    departamento: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Departamento",
        required: true
    },

});



export const usuarioModel = mongoose.model("usuarios", usuarioSchema)
