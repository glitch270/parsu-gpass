export const VEHICLE_TYPES = ["Motorcycle", "Tricycle", "Car", "SUV", "Van", "Truck"];
const PLATE_RE = /^([A-Z]{2,3}[ -]?[0-9]{3,4}|[0-9]{3,4}[ -]?[A-Z]{2,3})$/i;

// Returns an array of messages. Empty array = valid.
export function validateVehicle(v = {}) {
  const errors = [];
  const currentYear = new Date().getFullYear();

  const applicantId = Number(v.applicant_id);
  if (v.applicant_id == null || String(v.applicant_id).trim() === "")
    errors.push("Owner is required");
  else if (typeof v.applicant_id === "boolean" || !Number.isInteger(applicantId) || applicantId < 1 || applicantId > 2147483647)
    errors.push("Choose a valid owner");

  if (!v.vehicle_type) errors.push("Vehicle type is required");
  else if (!VEHICLE_TYPES.includes(v.vehicle_type)) errors.push("Choose a vehicle type from the list");

  const year = Number(v.year_model);
  if (!v.year_model) errors.push("Year model is required");
  else if (!Number.isInteger(year) || year < 1980 || year > currentYear)
    errors.push(`Year must be between 1980 and ${currentYear}`);

  const plate = String(v.plate_number ?? "").trim();
  if (!plate) errors.push("Plate number is required");
  else if (plate.length > 30) errors.push("Plate number is too long (max 30)");
  else if (!PLATE_RE.test(plate)) errors.push("Plate number must look like ABC 1234");

  const color = String(v.color ?? "").trim();
  if (!color) errors.push("Color is required");
  else if (color.length > 50) errors.push("Color is too long (max 50)");

  const lic = String(v.license_number ?? "").trim();
  if (lic.length > 50) errors.push("License number is too long (max 50)");

  return errors;
}
