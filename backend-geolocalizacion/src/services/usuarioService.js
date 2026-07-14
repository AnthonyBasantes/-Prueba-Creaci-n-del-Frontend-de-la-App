const Usuario=require("../models/Usuario");
exports.crear=(datos)=>Usuario.create(datos);
exports.listar=()=>Usuario.find().select("-password").sort({createdAt:-1});
