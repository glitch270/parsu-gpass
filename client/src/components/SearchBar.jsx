import { VEHICLE_TYPES } from "../validate.js";

export default function SearchBar({ q, type, onQChange, onTypeChange }) {
  return (
    <form className="search-bar" role="search" onSubmit={(e) => e.preventDefault()}>
      <div className="field">
        <label htmlFor="search">Search</label>
        <input id="search" type="search" value={q} placeholder="Plate, owner, color…"
          onChange={(e) => onQChange(e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor="type-filter">Vehicle type</label>
        <select id="type-filter" value={type} onChange={(e) => onTypeChange(e.target.value)}>
          <option value="">All types</option>
          {VEHICLE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>
    </form>
  );
}
