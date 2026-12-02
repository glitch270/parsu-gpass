import { useState } from "react";
import { Link } from "react-router-dom";
import { VEHICLE_TYPES, validateVehicle } from "../validate.js";

const EMPTY = { applicant_id: "", vehicle_type: "", year_model: "", plate_number: "", color: "", license_number: "" };

function Field({ id, label, required, error, hint, children }) {
  const describedBy = [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={`field ${error ? "has-error" : ""}`}>
      <label htmlFor={id}>{label}{required && <span aria-hidden="true"> *</span>}</label>
      {children({ id, "aria-invalid": error ? "true" : undefined, "aria-describedby": describedBy, "aria-required": required || undefined })}
      {hint && <small id={`${id}-hint`} className="hint">{hint}</small>}
      {error && <small id={`${id}-error`} className="field-error">{error}</small>}
    </div>
  );
}

export default function VehicleForm({ initial, applicants, submitLabel, saving, serverErrors = [], onSubmit }) {
  const [values, setValues] = useState({ ...EMPTY, ...initial });
  const [errors, setErrors] = useState({});

  const set = (name) => (e) => setValues((v) => ({ ...v, [name]: e.target.value }));

  function handleSubmit(e) {
    e.preventDefault();
    const found = validateVehicle(values, applicants);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }
    onSubmit({
      ...values,
      applicant_id: Number(values.applicant_id),
      plate_number: values.plate_number.trim().toUpperCase(),
      color: values.color.trim(),
      license_number: values.license_number.trim(),
    });
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      {serverErrors.length > 0 && (
        <div className="message message-error" role="alert">
          <ul>{serverErrors.map((m) => <li key={m}>{m}</li>)}</ul>
        </div>
      )}
      <p className="hint">Fields marked * are required.</p>

      <Field id="applicant_id" label="Owner" required error={errors.applicant_id}>
        {(p) => (
          <select {...p} value={values.applicant_id} onChange={set("applicant_id")}>
            <option value="">Choose an owner</option>
            {applicants.map((a) => (
              <option key={a.applicant_id} value={a.applicant_id}>
                {a.first_name} {a.last_name} ({a.school_id})
              </option>
            ))}
          </select>
        )}
      </Field>

      <Field id="vehicle_type" label="Vehicle type" required error={errors.vehicle_type}>
        {(p) => (
          <select {...p} value={values.vehicle_type} onChange={set("vehicle_type")}>
            <option value="">Select type…</option>
            {VEHICLE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        )}
      </Field>

      <Field id="year_model" label="Year model" required error={errors.year_model}>
        {(p) => <input {...p} type="number" inputMode="numeric" value={values.year_model} onChange={set("year_model")} />}
      </Field>

      <Field id="plate_number" label="Plate number" required error={errors.plate_number} hint="Example: ABC 1234">
        {(p) => <input {...p} type="text" maxLength={30} autoComplete="off" value={values.plate_number} onChange={set("plate_number")} />}
      </Field>

      <Field id="color" label="Color" required error={errors.color}>
        {(p) => <input {...p} type="text" maxLength={50} value={values.color} onChange={set("color")} />}
      </Field>

      <Field id="license_number" label="Driver's license number" error={errors.license_number} hint="Optional">
        {(p) => <input {...p} type="text" maxLength={50} value={values.license_number} onChange={set("license_number")} />}
      </Field>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? "Saving…" : submitLabel}</button>
        <Link className="btn" to="/">Cancel</Link>
      </div>
    </form>
  );
}
