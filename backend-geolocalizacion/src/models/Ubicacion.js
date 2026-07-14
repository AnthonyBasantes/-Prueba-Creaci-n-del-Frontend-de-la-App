const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  usuarioId:{type:mongoose.Schema.Types.ObjectId,ref:"Usuario",required:true,index:true},
  latitud:{type:Number,required:true,min:-90,max:90},
  longitud:{type:Number,required:true,min:-180,max:180},
  direccion:{type:String,trim:true,default:"Dirección no especificada"},
  precisionMetros:{type:Number,min:0,default:0},
  fechaRegistro:{type:Date,default:Date.now}
},{timestamps:true,versionKey:false});
module.exports = mongoose.model("Ubicacion",schema);
