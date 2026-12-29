import { MigrationInterface, QueryRunner } from "typeorm";

export class SellerMigratation1795351772883 implements MigrationInterface {
    name = 'SellerMigratation1795351772883'

    public async up(queryRunner: QueryRunner): Promise<void> {
        // Create temporary product table with sellerId
        await queryRunner.query(`CREATE TABLE "temporary_product" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL,"name" varchar NOT NULL,"description" text NOT NULL,"price" decimal(10,2) NOT NULL,"Stockquantity" integer NOT NULL,"imagePath" varchar,"categoryId" integer,"sellerId" integer NOT NULL,CONSTRAINT "FK_ff0c0301a95e517153df97f6812"
      FOREIGN KEY ("categoryId")
      REFERENCES "sub_category" ("id")
      ON DELETE NO ACTION
      ON UPDATE NO ACTION,
    CONSTRAINT "FK_d5cac481d22dacaf4d53f900a3f"
      FOREIGN KEY ("sellerId")
      REFERENCES "user" ("id")
      ON DELETE NO ACTION
      ON UPDATE NO ACTION
  )
`);

        // Copy existing products and assign seller ID
    await queryRunner.query(`INSERT INTO "temporary_product" ("id","name","description","price","Stockquantity","imagePath","categoryId","sellerId")SELECT
    "id",
    "name",
    "description",
    "price",
    "Stockquantity",
    "imagePath",
    "categoryId",
    ?
  FROM "product"
`, [9]);

        // Replace old product table
    await queryRunner.query(`DROP TABLE "product"`);

    await queryRunner.query(`ALTER TABLE "temporary_product"RENAME TO "product"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "order" RENAME TO "temporary_order"`);
        await queryRunner.query(`CREATE TABLE "order" ("Orderid" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "totalAmount" decimal(10,2) NOT NULL, "orderDate" datetime NOT NULL DEFAULT (datetime('now')), "paymentMethod" varchar NOT NULL, "userId" integer, "createdAt" datetime, CONSTRAINT "FK_caabe91507b3379c7ba73637b84" FOREIGN KEY ("userId") REFERENCES "user" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "order"("Orderid", "totalAmount", "orderDate", "paymentMethod", "userId", "createdAt") SELECT "Orderid", "totalAmount", "orderDate", "paymentMethod", "userId", "createdAt" FROM "temporary_order"`);
        await queryRunner.query(`DROP TABLE "temporary_order"`);
    }

}
