const router=require("express").Router();
const controller=require("../controllers/ubicacionController");
router.get("/",controller.listar);
router.post("/",controller.crear);
module.exports=router;
