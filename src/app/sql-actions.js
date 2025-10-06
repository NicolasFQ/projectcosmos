"use server";

import { db } from "@/lib/sqlite";

export async function listObjectsSql() {
  const stmt = db.prepare("SELECT * FROM CelestialObject ORDER BY id DESC");
  return stmt.all();
}

export async function createObjectSql(formData) {
  const name = formData.get("name")?.toString().trim();
  const type = formData.get("type")?.toString().trim();
  const distanceLy = Number(formData.get("distanceLy"));
  const description = formData.get("description")?.toString().trim() || null;
  if (!name || !type || Number.isNaN(distanceLy)) {
    throw new Error("Campos obrigatórios ausentes");
  }
  const stmt = db.prepare(`
    INSERT INTO CelestialObject (name, type, distanceLy, description)
    VALUES (@name, @type, @distanceLy, @description)
  `);
  stmt.run({ name, type, distanceLy, description });
}

export async function deleteObjectSql(id) {
  const parsedId = Number(id);
  if (Number.isNaN(parsedId)) return;
  db.prepare("DELETE FROM CelestialObject WHERE id = ?").run(parsedId);
}

