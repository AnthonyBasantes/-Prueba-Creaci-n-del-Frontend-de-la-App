const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  usuarioId:{type:mongoose.Schema.Types.ObjectId,ref:"Usuario",required:true,index:true},
  tipo:{type:String,enum:["emergencia","llegada","sin_senal","bateria_baja"],required:true},
  mensaje:{type:String,required:true,trim:true},
  latitud:{type:Number,min:-90,max:90},
  longitud:{type:Number,min:-180,max:180},
  estado:{type:String,enum:["pendiente","atendida"],default:"pendiente"},
  fechaRegistro:{type:Date,default:Date.now}
},{timestamps:true,versionKey:false});
module.exports = mongoose.model("Alerta",schema);
