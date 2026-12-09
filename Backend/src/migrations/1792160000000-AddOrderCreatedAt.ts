import { MigrationInterface, QueryRunner } from "typeorm";

export class AddOrderCreatedAt1792160000000 implements MigrationInterface {
    name = "AddOrderCreatedAt1792160000000";

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "order" ADD COLUMN "createdAt" datetime`);
        await queryRunner.query(`UPDATE "order" SET "createdAt" = datetime('now') WHERE "createdAt" IS NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "order" DROP COLUMN "createdAt"`);
    }
}