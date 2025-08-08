
import { Router } from "express";
import { getAll, getById, add } from "../controllers/product.controller";
const router = Router();

router.get("/products", getAll); 
router.get("/products/:id", getById);
router.post("/products", add);

export default router;
