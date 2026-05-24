import { useState } from "react";
import "./VehicleTable.css";

function VehicleTable({ vehicles }) {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("All");

  const filteredVehicles = vehicles
    .filter((v) =>
      v.license.toLowerCase().includes(search.toLowerCase())
    )
    .filter((v) =>
      filterType === "All" ? true : v.type === filterType
    );

  return (
    <div className="table-container">

      {/* 🔍 controls */}
      <div className="controls">
        <input
          placeholder="Search License Plate"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Car">Car</option>
          <option value="Bike">Bike</option>
          <option value="Truck">Truck</option>
        </select>
      </div>

      {/* 📊 Table */}
      <table>
        <thead>
          <tr>
            <th>License</th>
            <th>Type</th>
            <th>Status</th>
            <th>Official</th>
            <th>Time</th>
            <th>Amount</th>
          </tr>
        </thead>

        <tbody>
          {filteredVehicles.map((v, i) => (
            <tr key={i}>
              <td>{v.license}</td>
              <td>{v.type}</td>
              <td>{v.status}</td>
              <td>{v.official ? "Yes" : "No"}</td>
              <td>{v.time}</td>
              <td>${v.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default VehicleTable;