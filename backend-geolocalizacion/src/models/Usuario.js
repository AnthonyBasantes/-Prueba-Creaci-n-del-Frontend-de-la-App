const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  nombre:{type:String,required:[true,"El nombre es obligatorio"],trim:true,minlength:3},
  correo:{type:String,required:[true,"El correo es obligatorio"],unique:true,lowercase:true,trim:true,match:/^[^\s@]+@[^\s@]+\.[^\s@]+$/},
  password:{type:String,required:[true,"La contraseña es obligatoria"],minlength:6},
  rol:{type:String,enum:["admin","persona"],default:"persona"},
  activo:{type:Boolean,default:true}
},{timestamps:true,versionKey:false});
module.exports = mongoose.model("Usuario",schema);
