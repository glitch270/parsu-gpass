import { Router } from "express";
import { pool } from "../db.js";

const router = Router();

// GET /api/applicants  (dropdown options, read only)
router.get("/", async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT applicant_id, first_name, last_name, school_id
       FROM applicant_profiles
       ORDER BY last_name, first_name`
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not load applicants" });
  }
});

export default router;
