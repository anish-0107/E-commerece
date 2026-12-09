import { Router } from "express";
import { authorise } from "../middleware/AuthMiddleware";
import { getAllUser, lockUser, unlockUser } from "../controller/adminController";
import { getAllSales } from "../controller/admin-taxonamy";

const adminRoutes  = Router()

adminRoutes.put('/lockUser/:id',authorise(['admin']),lockUser)
adminRoutes.put('/unlockUser/:id', unlockUser)
adminRoutes.get('/allusers',getAllUser)

adminRoutes.get('/allsales',authorise(['admin']),getAllSales)

export default adminRoutes
