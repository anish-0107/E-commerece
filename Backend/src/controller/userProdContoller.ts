import { Request, Response } from "express";
import { catchAsync } from "../utils/catchAsync";
import { AppDatasorce } from "../data-source";
import { ProductType } from "../entity/product-type";
import { Product } from "../entity/product";
import redisClient from "../Redis";
import { log } from "node:console";
import { AppError } from "../utils/global-Error";
import { getOrSetCache } from "../cache-service";


const typerepo = AppDatasorce.getRepository(ProductType)
const prodrepo = AppDatasorce.getRepository(Product)

export const getTaxonomy = catchAsync(async (req: Request, res: Response) => {

    try {
        const taxonomy = await typerepo.find({
            relations: ['categories', 'categories.subCategory']
        })

        res.json(taxonomy);
    }
    catch (err) {
        res.status(500).json({ message: "error loading categories" })
    }
}
)

export const searchProducts = catchAsync(
  async (req: Request, res: Response) => {
    const {query,subCategoryId, categoryId, typeId, minPrice, maxPrice,} = req.query;

    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));
    const skip = (page - 1) * limit;

    // 1. Create a unique key for this search request
    const cacheKey = `products:search:${JSON.stringify({
      query: query ?? "",
      subCategoryId: subCategoryId ?? "",
      categoryId: categoryId ?? "",
      typeId: typeId ?? "",
      minPrice: minPrice ?? "",
      maxPrice: maxPrice ?? "",
      page,
      limit,
    })}`;

    // 2. Get data from Redis or execute the database query
    const result = await getOrSetCache(
      cacheKey,
      async () => {
        const qb = prodrepo
          .createQueryBuilder("product")
          .leftJoinAndSelect("product.category", "subCategory")
          .leftJoinAndSelect("subCategory.category", "category")
          .leftJoinAndSelect("category.type", "type");

        if (query) {
          qb.andWhere(
            "(product.name LIKE :q OR product.description LIKE :q)",
            { q: `%${query}%` }
          );
        }

        if (subCategoryId) {
          qb.andWhere("subCategory.id = :subId", {
            subId: subCategoryId,
          });
        } else if (categoryId) {
          qb.andWhere("category.id = :catId", {
            catId: categoryId,
          });
        } else if (typeId) {
          qb.andWhere("type.id = :typeId", {
            typeId,
          });
        }

        if (minPrice !== undefined) {
          qb.andWhere("product.price >= :min", {
            min: Number(minPrice),
          });
        }

        if (maxPrice !== undefined) {
          qb.andWhere("product.price <= :max", {
            max: Number(maxPrice),
          });
        }

        qb.andWhere("product.Stockquantity >= 0");

        qb.skip(skip).take(limit);

        const [products, total] = await qb.getManyAndCount();

        return {
          data: products,
          totalCount: total,
          currentPage: page,
          totalPages: Math.ceil(total / limit),
        };
      },
      300
    );

    // 3. Return the result
    res.json(result);
  }
);

export const getOutOfstockProudtct = catchAsync(async(req:Request, res:Response)=>{
    
    const outOfStockProducts = await prodrepo.find({
        where: { Stockquantity: 0 },
        relations: ["category", "category.category", "category.category.type"]
    });
    res.json(outOfStockProducts);
})

export const getSingleProdDetails = catchAsync(async (req: Request, res: Response) => {

    const id = Number(req.params.id)
    const cacheKey = `product:${id}`;

    // console.log(id);

    try{

        const prodDetails= await getOrSetCache(
            cacheKey,
            async () => {
                return await prodrepo.findOne({
                    where: { id },
                    relations: ["category", "category.category", "category.category.type"]
                });
            },
            300 //time to leave
        );

        if (!prodDetails) {
            return res.status(404).json("no product found");
        }

        res.json(prodDetails);
    }
    catch(err){
        res.status(500).json({ message: "Error occurred" })
    }
})

export const getAllproducts = catchAsync(async(req:Request, res:Response)=>{
    try{

        const AllProd =  await getOrSetCache(
            "allProductsPage1",
             async () => {
            return await prodrepo.find({relations:["category"]});
        }, 300);

            res.json(AllProd)
    
    }
    catch(err){
        res.status(500).json({ message: "Error occurred" })
    }

})

