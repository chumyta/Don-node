import express from "express";
import pedidoController from "../controllers/pedidoController.js";

const router = express.Router();

router.post("/pedido", pedidoController.registrarPedido);

router.get("/pedidos", pedidoController.listarPedidos);

export default router;