import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { listVehicles, deleteVehicle } from "../api.js";
import SearchBar from "../components/SearchBar.jsx";
import VehicleTable from "../components/VehicleTable.jsx";
import DeleteVehicleDialog from "../components/DeleteVehicleDialog.jsx";
import Message from "../components/Message.jsx";
import Loading from "../components/Loading.jsx";

export default function VehicleListPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [type, setType] = useState("");
  const [vehicles, setVehicles] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);
  const [success, setSuccess] = useState(location.state?.flash || "");
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // Clear the one-time flash message from history so a refresh does not show it again
  useEffect(() => {
    if (location.state?.flash) navigate(location.pathname, { replace: true, state: null });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Search and filter: wait 250 ms after typing, ignore out-of-date responses
  useEffect(() => {
    let ignore = false;
    setStatus("loading");
    const timer = setTimeout(() => {
      listVehicles({ q, type })
        .then((rows) => { if (!ignore) { setVehicles(rows); setStatus("ready"); } })
        .catch((err) => { if (!ignore) { setError(err.message); setStatus("error"); } });
    }, 250);
    return () => { ignore = true; clearTimeout(timer); };
  }, [q, type, reload]);

  async function confirmDelete() {
    setDeleting(true);
    setDeleteError("");
    try {
      await deleteVehicle(toDelete.vehicle_id);
      setVehicles((rows) => rows.filter((v) => v.vehicle_id !== toDelete.vehicle_id));
      setSuccess(`Vehicle ${toDelete.plate_number} was deleted.`);
      setToDelete(null);
    } catch (err) {
      setDeleteError(err.message);
      setToDelete(null);
    } finally {
      setDeleting(false);
    }
  }

  const filtering = q.trim() !== "" || type !== "";

  return (
    <section>
      <div className="page-head">
        <h1>Vehicles</h1>
        <Link className="btn btn-primary" to="/vehicles/new">+ Add vehicle</Link>
      </div>

      {success && <Message kind="success" onClose={() => setSuccess("")}>{success}</Message>}
      {deleteError && <Message kind="error" onClose={() => setDeleteError("")}>{deleteError}</Message>}

      <SearchBar q={q} type={type} onQChange={setQ} onTypeChange={setType} />

      {status === "loading" && <Loading label="Loading vehicles…" />}

      {status === "error" && (
        <div>
          <Message kind="error">{error}</Message>
          <button type="button" className="btn" onClick={() => setReload((n) => n + 1)}>Try again</button>
        </div>
      )}

      {status === "ready" && vehicles.length === 0 && (
        <div className="empty">
          {filtering
            ? <p>No vehicles match your search.</p>
            : <p>No vehicles yet. <Link to="/vehicles/new">Add the first one.</Link></p>}
        </div>
      )}

      {status === "ready" && vehicles.length > 0 && (
        <>
          <p className="count" aria-live="polite">{vehicles.length} vehicle{vehicles.length === 1 ? "" : "s"}</p>
          <VehicleTable vehicles={vehicles} onDelete={setToDelete} />
        </>
      )}

      <DeleteVehicleDialog vehicle={toDelete} busy={deleting} onConfirm={confirmDelete} onCancel={() => !deleting && setToDelete(null)} />
    </section>
  );
}
