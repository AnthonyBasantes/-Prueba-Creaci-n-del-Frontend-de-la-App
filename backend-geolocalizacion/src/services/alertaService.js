const Alerta=require("../models/Alerta");
const Usuario=require("../models/Usuario");
exports.crear=async(datos)=>{if(!(await Usuario.exists({_id:datos.usuarioId}))){const e=new Error("El usuario indicado no existe");e.status=404;throw e;}return Alerta.create(datos);};
exports.listar=()=>Alerta.find().populate("usuarioId","nombre correo rol").sort({fechaRegistro:-1});
