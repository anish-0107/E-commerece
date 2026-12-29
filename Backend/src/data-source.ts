import dotenv from "dotenv";
import path from "path";
import { DataSource } from "typeorm";

dotenv.config({
  path: path.resolve(__dirname, "../.env"),
});

export const AppDatasorce = new DataSource({
  type: "postgres",

  url: process.env.DATABASE_URL,

  ssl: {
    rejectUnauthorized: false
  },

  synchronize: false,
  logging: process.env.NODE_ENV !== "production",

  entities: ["src/entity/**/*.ts"],

  migrations: ["src/migrations-postgres/*.ts"],

  extra: {
    max: 1,
    options: "-c timezone=UTC"
  }
});