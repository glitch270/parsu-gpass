import { Router } from "express";
import { pool } from "../db.js";
import { validateVehicle } from "../validators/vehicle.js";

const router = Router();

const BASE_SELECT = `
  SELECT v.vehicle_id, v.applicant_id, v.vehicle_type, v.year_model,
         v.plate_number, v.color, v.license_number, v.created_at,
         CONCAT_WS(' ', a.first_name, a.last_name) AS owner_name
  FROM vehicles v
  INNER JOIN applicant_profiles a ON a.applicant_id = v.applicant_id`;

// SR6: the id must be a positive whole number
function isValidId(value) {
  return /^[1-9][0-9]*$/.test(value) && Number(value) <= 2147483647;
}

function cleanBody(b) {
  return {
    applicant_id: Number(b.applicant_id),
    vehicle_type: b.vehicle_type,
    year_model: Number(b.year_model),
    plate_number: String(b.plate_number).trim().toUpperCase(),
    color: String(b.color).trim(),
    license_number: String(b.license_number ?? "").trim() || null,
  };
}

const badInput = (res, errors) =>
  res.status(400).json({ error: "Please fix the highlighted fields", errors });

// GET /api/vehicles?q=&type=
router.get("/", async (req, res) => {
  const q = String(req.query.q ?? "").trim();
  const type = String(req.query.type ?? "").trim();
  try {
    const { rows } = await pool.query(
      `${BASE_SELECT}
       WHERE ($1 = '' OR v.vehicle_type = $1)
         AND ($2 = '' OR v.plate_number ILIKE '%' || $2 || '%'
                      OR v.color ILIKE '%' || $2 || '%'
                      OR v.vehicle_type ILIKE '%' || $2 || '%'
                      OR CONCAT_WS(' ', a.first_name, a.last_name) ILIKE '%' || $2 || '%')
       ORDER BY v.vehicle_id DESC`,
      [type, q]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not load vehicles" });
  }
});

// GET /api/vehicles/:id
router.get("/:id", async (req, res) => {
  if (!isValidId(req.params.id)) return res.status(404).json({ error: "Vehicle not found" });
  try {
    const { rows } = await pool.query(`${BASE_SELECT} WHERE v.vehicle_id = $1`, [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: "Vehicle not found" });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not load the vehicle" });
  }
});

// POST /api/vehicles
router.post("/", async (req, res) => {
  const errors = validateVehicle(req.body);
  if (errors.length) return badInput(res, errors);
  const d = cleanBody(req.body);
  try {
    const applicant = await pool.query(
      "SELECT 1 FROM applicant_profiles WHERE applicant_id = $1",
      [d.applicant_id]
    );
    if (applicant.rowCount === 0) return badInput(res, ["Choose a valid owner"]);

    const inserted = await pool.query(
      `INSERT INTO vehicles (applicant_id, vehicle_type, year_model, plate_number, color, license_number)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING vehicle_id`,
      [d.applicant_id, d.vehicle_type, d.year_model, d.plate_number, d.color, d.license_number]
    );
    const { rows } = await pool.query(`${BASE_SELECT} WHERE v.vehicle_id = $1`, [inserted.rows[0].vehicle_id]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not save the vehicle" });
  }
});

// PUT /api/vehicles/:id
router.put("/:id", async (req, res) => {
  if (!isValidId(req.params.id)) return res.status(404).json({ error: "Vehicle not found" });
  const errors = validateVehicle(req.body);
  if (errors.length) return badInput(res, errors);
  const d = cleanBody(req.body);
  try {
    const applicant = await pool.query(
      "SELECT 1 FROM applicant_profiles WHERE applicant_id = $1",
      [d.applicant_id]
    );
    if (applicant.rowCount === 0) return badInput(res, ["Choose a valid owner"]);

    const result = await pool.query(
      `UPDATE vehicles
       SET applicant_id = $1, vehicle_type = $2, year_model = $3,
           plate_number = $4, color = $5, license_number = $6
       WHERE vehicle_id = $7
       RETURNING vehicle_id`,
      [d.applicant_id, d.vehicle_type, d.year_model, d.plate_number, d.color, d.license_number, req.params.id]
    );
    if (result.rowCount === 0) return res.status(404).json({ error: "Vehicle not found" });
    const { rows } = await pool.query(`${BASE_SELECT} WHERE v.vehicle_id = $1`, [req.params.id]);
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not update the vehicle" });
  }
});

// DELETE /api/vehicles/:id
router.delete("/:id", async (req, res) => {
  if (!isValidId(req.params.id)) return res.status(404).json({ error: "Vehicle not found" });
  try {
    const result = await pool.query("DELETE FROM vehicles WHERE vehicle_id = $1", [req.params.id]);
    if (result.rowCount === 0) return res.status(404).json({ error: "Vehicle not found" });
    res.status(204).end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not delete the vehicle" });
  }
});

export default router;
