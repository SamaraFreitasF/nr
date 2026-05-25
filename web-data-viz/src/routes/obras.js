// routes/obras.js
var express         = require("express");
var router          = express.Router();
var obraController  = require("../controllers/obraController");

// GET  /api/obras?regiao=norte&status=em_andamento&busca=paulista
router.get("/",         obraController.listar);
router.get("/:id",      obraController.buscarPorId);
router.post("/",        obraController.cadastrar);
router.put("/:id",      obraController.atualizar);
router.delete("/:id",   obraController.excluir);

module.exports = router;
