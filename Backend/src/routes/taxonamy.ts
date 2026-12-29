import { Router } from "express";
import { addCategory, addSubcategory, addType, getAllCategories, getAllSubCate, getAllType, removeType } from "../controller/admin-taxonamy";
import { authorise } from "../middleware/AuthMiddleware";

const taxonamyRoutes = Router()

taxonamyRoutes.post("/addType",authorise(['admin']),addType)
taxonamyRoutes.post("/addCategory",authorise(['admin']), addCategory)
taxonamyRoutes.post("/addSubCate",authorise(['admin']), addSubcategory)
taxonamyRoutes.delete('/delete/:id',authorise(['admin']),removeType)
taxonamyRoutes.get('/allTypes',authorise(['admin', 'seller']), getAllType)
taxonamyRoutes.get('/allCategories',authorise(['admin', 'seller']), getAllCategories)
taxonamyRoutes.get('/allSubCate',authorise(['admin', 'seller']), getAllSubCate)



export default taxonamyRoutes;

