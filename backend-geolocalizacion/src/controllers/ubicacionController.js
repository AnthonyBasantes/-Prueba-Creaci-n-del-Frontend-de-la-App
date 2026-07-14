const service=require("../services/ubicacionService");
exports.crear=async(req,res,next)=>{try{const datos=await service.crear(req.body);res.status(201).json({mensaje:"Ubicación registrada correctamente",datos});}catch(e){next(e);}};
exports.listar=async(req,res,next)=>{try{const datos=await service.listar();res.status(200).json({total:datos.length,datos});}catch(e){next(e);}};
