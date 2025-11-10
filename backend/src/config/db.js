import mongoose from "mongoose";


export const conexionMongo = async ()=>{
    try {
        await mongoose.connect(process.env.BD_URL,{dbName:"metaldeck"});       
        console.log("conexion exitosa base de datos");
    } catch (error) {

        console.error("Error de conexion: ", error);
    }
    }

