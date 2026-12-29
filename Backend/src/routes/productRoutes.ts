import { Router } from "express";
import { addProduct, deleteProd, getAllSeller, updateProduct } from "../controller/adminProduct";
import { upload } from "../middleware/uploadMiddleware";
import { authorise } from "../middleware/AuthMiddleware";
import { getAllproducts, getOutOfstockProudtct, getSingleProdDetails, getTaxonomy, searchProducts } from "../controller/userProdContoller";

const prodRoutes = Router()

// routes fpor admin only
prodRoutes.post("/add",authorise(['admin', 'seller']),upload.single('imagePath'),addProduct)
prodRoutes.patch("/update/:id",authorise(["admin", "seller"]),updateProduct)
prodRoutes.delete("/delete/:id", authorise(['admin', 'seller']),deleteProd)
prodRoutes.get("/allseller",authorise(['admin']),getAllSeller)
prodRoutes.get("/outofstock",authorise(['admin']),getOutOfstockProudtct)


// routes for guest and user only
prodRoutes.get("/types",getTaxonomy)
prodRoutes.get("/allproducts", getAllproducts)
prodRoutes.get("/search", searchProducts)
prodRoutes.get("/getsingle/:id", getSingleProdDetails)


export default prodRoutes