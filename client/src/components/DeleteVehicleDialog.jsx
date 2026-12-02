import ConfirmDialog from "./ConfirmDialog.jsx";

export default function DeleteVehicleDialog({ vehicle, busy, onConfirm, onCancel }) {
  return (
    <ConfirmDialog open={Boolean(vehicle)} title="Delete this vehicle?" busy={busy}
      onConfirm={onConfirm} onCancel={onCancel}>
      {vehicle && (
        <p>
          You are about to delete <strong>{vehicle.plate_number}</strong> ({vehicle.vehicle_type},{" "}
          {vehicle.owner_name}). Any gate pass applications for this vehicle will
          also be deleted. This cannot be undone.
        </p>
      )}
    </ConfirmDialog>
  );
}
