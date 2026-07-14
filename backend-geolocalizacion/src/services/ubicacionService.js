const Ubicacion=require("../models/Ubicacion");
const Usuario=require("../models/Usuario");
exports.crear=async(datos)=>{if(!(await Usuario.exists({_id:datos.usuarioId}))){const e=new Error("El usuario indicado no existe");e.status=404;throw e;}return Ubicacion.create(datos);};
exports.listar=()=>Ubicacion.find().populate("usuarioId","nombre correo rol").sort({fechaRegistro:-1});
