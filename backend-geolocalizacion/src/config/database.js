const mongoose = require("mongoose");
module.exports = async () => {
  if (!process.env.MONGODB_URI) throw new Error("La variable MONGODB_URI no está configurada");
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("MongoDB conectado correctamente");
};
