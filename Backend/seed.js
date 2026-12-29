"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeedDatabse = void 0;
const data_source_1 = require("./src/data-source");
const Category_1 = require("./src/entity/Category");
const product_1 = require("./src/entity/product");
const product_type_1 = require("./src/entity/product-type");
const Sub_CAtegory_1 = require("./src/entity/Sub-CAtegory");
const User_1 = require("./src/entity/User");
const SeedDatabse = async () => {
    try {
        await data_source_1.AppDatasorce.initialize();
        const typeRepo = data_source_1.AppDatasorce.getRepository(product_type_1.ProductType);
        const catRepo = data_source_1.AppDatasorce.getRepository(Category_1.Category);
        const subCatRepo = data_source_1.AppDatasorce.getRepository(Sub_CAtegory_1.SubCategory);
        const prodRepo = data_source_1.AppDatasorce.getRepository(product_1.Product);
        const userRepo = data_source_1.AppDatasorce.getRepository(User_1.User);
        console.log("🌱 Starting Repository-based seeding...");
        // --- 1. Seed Product Type ---
        const electronicsType = typeRepo.create({ name: 'Electronics' });
        const savedType = await typeRepo.save(electronicsType);
        // --- 2. Seed Category (Linked to Type) ---
        const computerCat = catRepo.create({
            name: 'Computers',
            type: savedType // Pass the entire object, TypeORM extracts the ID
        });
        const savedCat = await catRepo.save(computerCat);
        // --- 3. Seed Sub-Category (Linked to Category) ---
        const laptopSubCat = subCatRepo.create({
            name: 'Laptops',
            category: savedCat
        });
        const savedSubCat = await subCatRepo.save(laptopSubCat);
        // --- 4. Seed Product (Linked to Sub-Category) ---
        const product = prodRepo.create({
            name: 'MacBook Pro M3',
            description: 'Powerful Apple Silicon Laptop',
            price: 2499,
            Stockquantity: 25,
            category: savedSubCat, // Hierarchical link
            imagePath: '/productImages/macbook.jpg'
        });
        await prodRepo.save(product);
        // --- 5. Seed User ---
        const user = userRepo.create({
            name: 'Admin User',
            email: 'admin@library.com',
            passowrd: 'hashed_password_here', // In real app, use bcrypt
            role: 'admin'
        });
        await userRepo.save(user);
        console.log("✅ Database seeded successfully using Repositories!");
    }
    catch (error) {
        console.error("❌ Seeding failed:", error);
        process.exit(1);
    }
};
exports.SeedDatabse = SeedDatabse;
(0, exports.SeedDatabse)();
