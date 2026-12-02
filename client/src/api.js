import { vehicles as seedVehicles, applicants } from "./mockData.js";

// Section 3: sample data. Section 4: set VITE_USE_MOCK=false to call Express.
const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";
const API = (import.meta.env.VITE_API_URL || "http://localhost:3000") + "/api";

// ---------- real API ----------
async function request(path, options) {
  let res;
  try {
    res = await fetch(API + path, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    throw new ApiError("Cannot reach the server. Please try again.", 0);
  }
  if (res.status === 204) return null;
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(body.error || "Something went wrong", res.status, body.errors);
  return body;
}

export class ApiError extends Error {
  constructor(message, status, errors) {
    super(message);
    this.status = status;
    this.errors = errors || [];
  }
}

// ---------- mock API (in-memory, resets on reload) ----------
let db = seedVehicles.map((v) => ({ ...v }));
let nextId = db.length + 1;
const wait = (ms = 350) => new Promise((r) => setTimeout(r, ms));
const withOwner = (v) => {
  const a = applicants.find((x) => x.applicant_id === Number(v.applicant_id));
  return {
    ...v,
    owner_name: [a?.first_name, a?.last_name].filter(Boolean).join(" "),
  };
};

const mock = {
  async applicants() {
    await wait();
    return applicants;
  },
  async list({ q = "", type = "" } = {}) {
    await wait();
    const term = q.trim().toLowerCase();
    return db
      .map(withOwner)
      .filter((v) => !type || v.vehicle_type === type)
      .filter((v) =>
        !term ||
        [v.plate_number, v.color, v.vehicle_type, v.owner_name]
          .join(" ").toLowerCase().includes(term))
      .sort((a, b) => b.vehicle_id - a.vehicle_id);
  },
  async get(id) {
    await wait(200);
    const v = db.find((x) => x.vehicle_id === Number(id));
    if (!v) throw new ApiError("Vehicle not found", 404);
    return withOwner(v);
  },
  async create(data) {
    await wait();
    const v = { ...data, year_model: Number(data.year_model),
      license_number: data.license_number || null, vehicle_id: nextId++, created_at: new Date().toISOString() };
    db.push(v);
    return withOwner(v);
  },
  async update(id, data) {
    await wait();
    const i = db.findIndex((x) => x.vehicle_id === Number(id));
    if (i < 0) throw new ApiError("Vehicle not found", 404);
    db[i] = { ...db[i], ...data, year_model: Number(data.year_model),
      license_number: data.license_number || null };
    return withOwner(db[i]);
  },
  async remove(id) {
    await wait();
    const n = db.length;
    db = db.filter((x) => x.vehicle_id !== Number(id));
    if (db.length === n) throw new ApiError("Vehicle not found", 404);
    return null;
  },
};

// ---------- exported functions used by the pages ----------
export const listVehicles = ({ q = "", type = "" } = {}) =>
  USE_MOCK ? mock.list({ q, type })
    : request(`/vehicles?${new URLSearchParams({ q, type })}`);
export const getApplicants = () => (USE_MOCK ? mock.applicants() : request("/applicants"));
export const getVehicle = (id) => (USE_MOCK ? mock.get(id) : request(`/vehicles/${id}`));
export const createVehicle = (data) =>
  USE_MOCK ? mock.create(data) : request("/vehicles", { method: "POST", body: JSON.stringify(data) });
export const updateVehicle = (id, data) =>
  USE_MOCK ? mock.update(id, data) : request(`/vehicles/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const deleteVehicle = (id) =>
  USE_MOCK ? mock.remove(id) : request(`/vehicles/${id}`, { method: "DELETE" });
