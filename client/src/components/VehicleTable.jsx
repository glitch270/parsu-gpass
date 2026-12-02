import VehicleRow from "./VehicleRow.jsx";

export default function VehicleTable({ vehicles, onDelete }) {
  return (
    <table className="vehicle-table">
      <caption className="sr-only">Registered vehicles, newest first</caption>
      <thead>
        <tr>
          <th scope="col">Owner</th>
          <th scope="col">Plate</th>
          <th scope="col">Type</th>
          <th scope="col">Year</th>
          <th scope="col">Color</th>
          <th scope="col"><span className="sr-only">Actions</span></th>
        </tr>
      </thead>
      <tbody>
        {vehicles.map((v) => <VehicleRow key={v.vehicle_id} vehicle={v} onDelete={onDelete} />)}
      </tbody>
    </table>
  );
}
