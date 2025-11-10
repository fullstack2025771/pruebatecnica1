import { departamentoModel } from "../models/departamentos.models.js";
import { usuarioModel } from "../models/usuarios.models.js";


export const postUsuario = async (request, response) => {
    try {
        await usuarioModel.create(request.body);
        return response.status(200).json({
            "mensaje": "Empleado creado correctamente"
        });
    } catch (error) {
        return response.status(400).json({
            "message": "Fallo al crear el Empleado",
            "error": error.message || error
        })
    }
}



export const getAllUsuarios = async (request, response) => {
    try {
        const usuarioModel = await usuarioModel.find().populate("departamento");
        return response.status(200).json({
            "message": "Se encontraron todos los Empleados",

        })

    } catch (error) {
        return response.status(500).json({
            "message": "Fallo al crear el Cargo",
            "error": error.message || error
        })
    }

}

export const putUsuarioById = (request, response) => {
    try {
        const idForUpdate = Empleado.findByIdAndUpdate(request.params.id, request.body).populate("departamento");
        if (!idForUpdate)return request.status(404).json({error: "Empleado no encontrado"});
        response.json({message: "Empleado actualizado", data:idForUpdate});
    } catch (error) {
        return response.status(500).json({
            "message": "Empleado no encontrado",
            "error": error.message || error
        })
    }
}

export const deleteUsuarioById = async (request, response) => {
    try {
     const idForDelete = request.params.id;
     await usuarioModel.findByIdAndDelete(idForDelete);
     return response.status(200).json({
        "message": "Empleado eliminado",

     })


    } catch (error) {
        return response.status(500).json({
            "message": "Fallo eliminar",
            "error": error.message || error
        })
    }


}
