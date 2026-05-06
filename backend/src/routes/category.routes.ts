import { Router } from "express";
import * as categoriesController from "../controllers/category.controller.js";
 
let router = Router();

router.get("/", categoriesController.getCategories);
router.post("/",categoriesController.createCategories);
router.get("/:id",categoriesController.getCategoriesById);
router.delete("/:id",categoriesController.deleteCategories);
router.put("/:id",categoriesController.updateCategories);


export default router;