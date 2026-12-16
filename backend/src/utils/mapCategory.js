import { pool } from "../config/db.js";

export async function findCategoryIdByName(categoryName) {
  if (typeof categoryName !== "string" || !categoryName.trim()) {
    return null;
  }

  const { rows } = await pool.query(
    "SELECT category_id FROM category WHERE category_name = $1",
    [categoryName.trim()]
  );

  return rows[0]?.category_id ?? null;
}