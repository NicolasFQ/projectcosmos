import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

const dbPath = path.join(process.cwd(), "data", "dev.db");
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

const globalForDb = globalThis;
let dbInstance = globalForDb.__db || null;
if (!dbInstance) {
  dbInstance = new Database(dbPath);
  dbInstance.pragma("journal_mode = WAL");
}

// Ensure schema exists on every import (dev hot-reload safe)
dbInstance.exec(`
  CREATE TABLE IF NOT EXISTS CelestialObject (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    type TEXT NOT NULL,
    distanceLy REAL NOT NULL,
    description TEXT,
    discoveredAt TEXT NOT NULL DEFAULT (datetime('now'))
  )
`);

// Idempotent seed: ensure canonical entries exist without overwriting user data
const seedData = [
  { name: "Mercúrio", type: "Planeta", distanceLy: 0.0000158, description: "Planeta mais interno do Sistema Solar." },
  { name: "Vênus", type: "Planeta", distanceLy: 0.000027, description: "Planeta mais quente do Sistema Solar." },
  { name: "Terra", type: "Planeta", distanceLy: 0, description: "Nosso planeta azul." },
  { name: "Marte", type: "Planeta", distanceLy: 0.000051, description: "O planeta vermelho." },
  { name: "Júpiter", type: "Planeta", distanceLy: 0.000082, description: "Maior planeta do Sistema Solar." },
  { name: "Saturno", type: "Planeta", distanceLy: 0.00015, description: "Famoso por seus anéis." },
  { name: "Urano", type: "Planeta", distanceLy: 0.00032, description: "Planeta gelado com inclinação extrema." },
  { name: "Netuno", type: "Planeta", distanceLy: 0.00051, description: "Mais distante do Sol." },
  { name: "Proxima Centauri", type: "Estrela", distanceLy: 4.2465, description: "A estrela mais próxima do Sol." },
  { name: "Galáxia de Andrômeda", type: "Galáxia", distanceLy: 2537000, description: "Grande galáxia vizinha da Via Láctea." }
];
const selectByName = dbInstance.prepare("SELECT id FROM CelestialObject WHERE name = ? LIMIT 1");
const insert = dbInstance.prepare(
  `INSERT INTO CelestialObject (name, type, distanceLy, description) VALUES (@name, @type, @distanceLy, @description)`
);
const upsertTransaction = dbInstance.transaction((rows) => {
  for (const row of rows) {
    const exists = selectByName.get(row.name);
    if (!exists) insert.run(row);
  }
});
upsertTransaction(seedData);
if (process.env.NODE_ENV !== "production") {
  globalForDb.__db = dbInstance;
}

export const db = dbInstance;

