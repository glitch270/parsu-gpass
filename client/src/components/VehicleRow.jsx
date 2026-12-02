import { Link } from "react-router-dom";

export default function VehicleRow({ vehicle: v, onDelete }) {
  return (
    <tr>
      <td data-label="Owner">{v.owner_name}</td>
      <td data-label="Plate"><strong>{v.plate_number}</strong></td>
      <td data-label="Type">{v.vehicle_type}</td>
      <td data-label="Year">{v.year_model}</td>
      <td data-label="Color">{v.color}</td>
      <td data-label="Actions" className="actions">
        <Link className="btn btn-small" to={`/vehicles/${v.vehicle_id}`} aria-label={`View ${v.plate_number}`}>View</Link>
        <Link className="btn btn-small" to={`/vehicles/${v.vehicle_id}/edit`} aria-label={`Edit ${v.plate_number}`}>Edit</Link>
        <button type="button" className="btn btn-small btn-danger" onClick={() => onDelete(v)}
          aria-label={`Delete ${v.plate_number}`}>Delete</button>
      </td>
    </tr>
  );
}
