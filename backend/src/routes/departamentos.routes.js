import express from "express";
import {postDepartamento, getAllDepartamentos, putDepartamentoById, deleteDepartamentoById} from "../controllers/departamentos.controller.js";



export const departamentoRouter = express.Router();

departamentoRouter.post("/crear", postDepartamento);


departamentoRouter.get("/mostrar", getAllDepartamentos);



departamentoRouter.put("/actualizar/:id", putDepartamentoById);


departamentoRouter.delete("/eliminar/:id", deleteDepartamentoById);
