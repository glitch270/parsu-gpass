import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getVehicle, deleteVehicle } from "../api.js";
import DeleteVehicleDialog from "../components/DeleteVehicleDialog.jsx";
import Message from "../components/Message.jsx";
import Loading from "../components/Loading.jsx";

export default function VehicleDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [vehicle, setVehicle] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ready | notfound | error
  const [error, setError] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let ignore = false;
    setStatus("loading");
    getVehicle(id)
      .then((v) => { if (!ignore) { setVehicle(v); setStatus("ready"); } })
      .catch((err) => {
        if (ignore) return;
        if (err.status === 404) setStatus("notfound");
        else { setError(err.message); setStatus("error"); }
      });
    return () => { ignore = true; };
  }, [id]);

  async function confirmDelete() {
    setDeleting(true);
    try {
      await deleteVehicle(vehicle.vehicle_id);
      navigate("/", { state: { flash: `Vehicle ${vehicle.plate_number} was deleted.` } });
    } catch (err) {
      setError(err.message);
      setStatus("error");
      setConfirming(false);
      setDeleting(false);
    }
  }

  if (status === "loading") return <Loading label="Loading vehicle…" />;

  if (status === "notfound")
    return (
      <section className="empty">
        <h1>Vehicle not found</h1>
        <p>This vehicle does not exist or was already deleted.</p>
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

  const rows = [
    ["Owner", vehicle.owner_name],
    ["Vehicle type", vehicle.vehicle_type],
    ["Year model", vehicle.year_model],
    ["Plate number", vehicle.plate_number],
    ["Color", vehicle.color],
    ["Driver's license", vehicle.license_number || "Not provided"],
    ["Date added", new Date(vehicle.created_at).toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric" })],
  ];

  return (
    <section>
      <p><Link to="/">← Back to list</Link></p>
      <div className="page-head">
        <h1>{vehicle.plate_number}</h1>
        <div className="actions">
          <Link className="btn" to={`/vehicles/${vehicle.vehicle_id}/edit`}>Edit</Link>
          <button type="button" className="btn btn-danger" onClick={() => setConfirming(true)}>Delete</button>
        </div>
      </div>
      <dl className="detail">
        {rows.map(([label, value]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
      <DeleteVehicleDialog vehicle={confirming ? vehicle : null} busy={deleting} onConfirm={confirmDelete} onCancel={() => !deleting && setConfirming(false)} />
    </section>
  );
}
