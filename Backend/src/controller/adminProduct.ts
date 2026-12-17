import { Request, Response } from "express"
import { catchAsync } from "../utils/catchAsync"
import { AppDatasorce } from "../data-source"
import { Product } from "../entity/product"
import { AppError } from "../utils/global-Error"
import path from "path"
import fs from "fs"
import { SubCategory } from "../entity/Sub-CAtegory"
import { AuthRequest } from "../types/auth.types"
import { User } from "../entity/User"
const prodRepo = AppDatasorce.getRepository(Product)
const subCategoryRepo = AppDatasorce.getRepository(SubCategory)

export const addProduct = catchAsync(async (req: AuthRequest, res: Response) => {
    const { name, description, price, Stockquantity, subcategoryId, sellerId } = req.body

    const subCategory = await subCategoryRepo.findOne({ where: { id: Number(subcategoryId) } })
    if (!subCategory) {
        throw new AppError("Subcategory not found", 404)
    }
    const imagePath = req.file ? `/productImages/${req.file.filename}` : null

    const data = prodRepo.create({
        name,
        description,
        price: parseFloat(price),
        Stockquantity: parseInt(Stockquantity),
        category: subCategory,
        seller: sellerId,
        imagePath
    })
    
    await prodRepo.save(data)

    res.status(201).json({
        status: "success",
        data
    })
})

export const deleteProd = catchAsync(async (req: Request, res: Response) => {

    const { id } = req.params

    const prod = await prodRepo.findOneBy({ id: parseInt(id as string) })

    if (!prod) {
        throw res.status(404).json("product not found")
    }

    if (prod?.imagePath) {
        const fullpath = path.join(__dirname, '../..', prod.imagePath);
        if (fs.existsSync(fullpath)) {
            fs.unlinkSync(fullpath)
        }
    }

    await prodRepo.delete(id)
    await prodRepo.save


    res.status(201).json({
        status: "deleted sucessfully",
    })

})

export const updateProduct = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params
    const updated = req.body

    const prod = await prodRepo.findOneBy({ id: parseInt(id as string) })

    if (!prod) {
        throw res.json("product not found")
    }

    if (req.body.categoryId) {
        const categoryExists = await subCategoryRepo.findOneBy({ id: req.body.categoryId });
        if (!categoryExists) {
            return res.json({ message: "The Category ID you provided does not exist." });
        }
    }
    // update feilds
    Object.assign(prod,updated)

    // Manually handle the category relation if it's in the body
    if (req.body.categoryId) {
        // This tells TypeORM to link the product to a specific category ID
        prod.category = req.body.categoryId;
    }

    //if user want to chage the seller then he can 
    if(req.body.sellerId) {
        prod.seller = req.body.sellerId;
    }

    //if new image uploded delete the first one 
    if (req.file) {
        if (prod.imagePath) {
            const oldpath = path.join(__dirname, '../..', prod.imagePath)
            if (fs.existsSync(oldpath)) fs.unlinkSync(oldpath);
        }

        prod.imagePath = `/productImages/${req.file.filename}`
    }
    await prodRepo.save(prod)
    res.json(prod)
})

export const getAllSeller = catchAsync(async (req: Request, res: Response) => {
    const sellers = await AppDatasorce.getRepository(User).find({ where: { role: 'seller' } });
    res.json(sellers);
})