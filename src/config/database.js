import Database from "better-sqlite3";
import fs from "fs";
import path from "path";

const db = new Database("./src/database/techmart.db");

const schema = fs.readFileSync(
    path.resolve("./src/database/schema.sql"),
    "utf8"
);

db.exec(schema);

console.log("Banco SQLite conectado!");

export default db;