module.exports = (error, req, res, next) => {
  console.error(error);
  if (error.name === "ValidationError") return res.status(400).json({mensaje:"Datos de entrada inválidos",errores:Object.values(error.errors).map(e=>e.message)});
  if (error.code === 11000) return res.status(409).json({mensaje:"Ya existe un registro con esos datos únicos",campos:error.keyValue});
  if (error.name === "CastError") return res.status(400).json({mensaje:"Identificador inválido"});
  return res.status(error.status || 500).json({mensaje:error.message || "Error interno del servidor"});
};
