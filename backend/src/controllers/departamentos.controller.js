
 import { departamentoModel } from "../models/departamentos.models.js";

export const postDepartamento = async (request, response) => {
     try {
         await departamentoModel.create(request.body);
        return response.status(200).json({
             "mensaje": "departamento creado correctamente"
         })
     } catch (error) {
        return response.status(400).json({
          "message": "Fallo al crear el departamento",
          "error": error.message || error 
        })
     }  
}

export const getAllDepartamentos = async (request, response) => {
   try {
         const allDepartamentos = await departamentoModel.find();
        return response.status(200).json({
             "message": "Se encontraron todos los departamentos",
             "data": allDepartamentos
         });
     } catch (error) {
        return response.status(500).json({
          "message": "Fallo al crear el departamento",
          "error": error.message || error 
        })
     }  
}

export const putDepartamentoById = async (request, response) => {
     try {
        const idForUpdate = request.params.id;
        const dataForUpdate = request.body;
        await departamentoModel.findByIdAndUpdate(idForUpdate, dataForUpdate);
        return response.status(200).json({
            "message": "Departamento actualizado eficazmente"
        })

     } catch (error) {
        return response.status(500).json({
          "message": "Departamento no encontrado",
          "error": error.message || error 
     })   
}
}
export const deleteDepartamentoById = async (request, response) => {
       try {
          const idForDelete = request.params.id;
           await departamentoModel.findByIdAndDelete(idForDelete);
      
         return response.status(200).json({
            "message": "Departamento eliminado exitosamente"
         });

       } catch (error) {
        return response.status(500).json({
          "message": "Fallo al eliminar el departamento",
          "error": error.message || error 

       })

    } 

}