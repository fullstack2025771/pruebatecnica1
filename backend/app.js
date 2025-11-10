import express from 'express';
import dotenv from "dotenv"
import { conexionMongo } from "./src/config/db.js";
import {departamentoRouter } from "./src/routes/departamentos.routes.js";
import { usuarioRouter } from "./src/routes/usuarios.routes.js";
import cors from "cors";

const app = express();
dotenv.config();
const port = process.env.PORT;
conexionMongo();

app.get("/",(request, response)=>{
    res.send("Server works!")
});
app.use(cors())
app.use(express.json());
app.use("/departamentos", departamentoRouter);
app.use("/usuarios", usuarioRouter)
//`some text`
app.listen(port, ()=>{
    console.log(`Servidor ejecutandose en  http://localhost:${port}`)
});
