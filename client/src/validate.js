// Same rules will be repeated on the server (server/validators/vehicle.js).
export const VEHICLE_TYPES = ["Motorcycle", "Tricycle", "Car", "SUV", "Van", "Truck"];
// Letters-then-digits (ABC 1234) or digits-then-letters (1234 AB, tricycles)
const PLATE_RE = /^([A-Z]{2,3}[ -]?[0-9]{3,4}|[0-9]{3,4}[ -]?[A-Z]{2,3})$/i;

export function validateVehicle(v, applicants = []) {
  const errors = {};
  const currentYear = new Date().getFullYear();

  const applicantId = Number(v.applicant_id);
  if (v.applicant_id == null || String(v.applicant_id).trim() === "")
    errors.applicant_id = "Owner is required";
  else if (typeof v.applicant_id === "boolean" || !Number.isInteger(applicantId) ||
    applicantId < 1 || applicantId > 2147483647 ||
    !applicants.some((a) => Number(a.applicant_id) === applicantId))
    errors.applicant_id = "Choose a valid owner";

  if (!v.vehicle_type) errors.vehicle_type = "Vehicle type is required";
  else if (!VEHICLE_TYPES.includes(v.vehicle_type)) errors.vehicle_type = "Choose a type from the list";

  const year = Number(v.year_model);
  if (!v.year_model) errors.year_model = "Year model is required";
  else if (!Number.isInteger(year) || year < 1980 || year > currentYear)
    errors.year_model = `Year must be between 1980 and ${currentYear}`;

  const plate = (v.plate_number || "").trim();
  if (!plate) errors.plate_number = "Plate number is required";
  else if (plate.length > 30) errors.plate_number = "Plate number is too long (max 30)";
  else if (!PLATE_RE.test(plate)) errors.plate_number = "Use a format like ABC 1234";

  const color = (v.color || "").trim();
  if (!color) errors.color = "Color is required";
  else if (color.length > 50) errors.color = "Color is too long (max 50)";

  const lic = (v.license_number || "").trim();
  if (lic.length > 50) errors.license_number = "License number is too long (max 50)";

  return errors;
}
