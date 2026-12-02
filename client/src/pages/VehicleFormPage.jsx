import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { createVehicle, getApplicants, getVehicle, updateVehicle } from "../api.js";
import VehicleForm from "../components/VehicleForm.jsx";
import Message from "../components/Message.jsx";
import Loading from "../components/Loading.jsx";

// One page for both Add (/vehicles/new) and Edit (/vehicles/:id/edit)
export default function VehicleFormPage() {
  const { id } = useParams();
  const editing = Boolean(id);
  const navigate = useNavigate();
  const [initial, setInitial] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | notfound | error
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [serverErrors, setServerErrors] = useState([]);

  useEffect(() => {
    let ignore = false;
    setStatus("loading");
    Promise.all([getApplicants(), editing ? getVehicle(id) : Promise.resolve({})])
      .then(([loadedApplicants, vehicle]) => {
        if (ignore) return;
        setApplicants(loadedApplicants);
        setInitial(editing ? {
          applicant_id: vehicle.applicant_id,
          vehicle_type: vehicle.vehicle_type,
          year_model: String(vehicle.year_model),
          plate_number: vehicle.plate_number,
          color: vehicle.color,
          license_number: vehicle.license_number || "",
        } : {});
        setStatus("ready");
      })
      .catch((err) => {
        if (ignore) return;
        if (err.status === 404) setStatus("notfound");
        else { setError(err.message); setStatus("error"); }
      });
    return () => { ignore = true; };
  }, [id, editing]);

  async function handleSubmit(data) {
    setSaving(true);
    setServerErrors([]);
    try {
      const saved = editing ? await updateVehicle(id, data) : await createVehicle(data);
      navigate("/", { state: { flash: `Vehicle ${saved.plate_number} was ${editing ? "updated" : "added"}.` } });
    } catch (err) {
      setServerErrors(err.errors?.length ? err.errors : [err.message]);
      setSaving(false);
    }
  }

  if (status === "loading") return <Loading label="Loading form…" />;
  if (status === "notfound")
    return (
      <section className="empty">
        <h1>Vehicle not found</h1>
        <Link className="btn" to="/">Back to list</Link>
      </section>
    );
  if (status === "error")
    return (
      <section>
        <Message kind="error">{error}</Message>
        <Link className="btn" to="/">Back to list</Link>
      </section>
    );

  return (
    <section>
      <p><Link to="/">← Back to list</Link></p>
      <h1>{editing ? "Edit vehicle" : "Add vehicle"}</h1>
      <VehicleForm initial={initial} applicants={applicants} saving={saving} serverErrors={serverErrors}
        submitLabel={editing ? "Save changes" : "Add vehicle"} onSubmit={handleSubmit} />
    </section>
  );
}
