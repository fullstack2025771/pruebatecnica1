 import express from "express";
 import  {postUsuario, getAllUsuarios, putUsuarioById, deleteUsuarioById } from "../controllers/usuarios.controller.js";



 export const usuarioRouter = express.Router();
 
 usuarioRouter.post("/crear", postUsuario);
 
 
 usuarioRouter.get("/mostrar", getAllUsuarios);
 
 
 
 usuarioRouter.put("/actualizar/:id", putUsuarioById);
 
 
 usuarioRouter.delete("/eliminar/:id", deleteUsuarioById);
 