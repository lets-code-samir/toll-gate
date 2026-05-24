import { useState,useEffect } from "react";
import "./EntryForm.css";

function EntryForm({ addVehicle }) {
  const [license, setLicense] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState("Pending");
  const [official, setOfficial] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!license || !type) return;

  let amount = 0;

  if (!official && status === "Paid") {
    if (type === "Bike") amount = 2;
    if (type === "Car") amount = 5;
    if (type === "Truck") amount = 10;
   }

  addVehicle({
  license,
  type,
  status,
  official,
  amount,
  time: new Date().toLocaleString()
   });

    setLicense("");
    setType("");
    setStatus("Pending");
    setOfficial(false);
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>

      {/* License */}
      <input
        placeholder="License Plate"
        value={license}
        onChange={(e) => setLicense(e.target.value)}
      />

      {/* Vehicle Type */}
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option value="" disabled>
          Select Vehicle Type
        </option>
        <option value="Car">Car</option>
        <option value="Bike">Bike</option>
        <option value="Truck">Truck</option>
      </select>

      {/* Official */}
      <label>
        <input
          type="checkbox"
          checked={official}
          onChange={(e) => setOfficial(e.target.checked)}
        />
        Official Vehicle (No Fees)
      </label>

      {/* Status */}
      <div className="radio-group">
        <div className="radio-group">
  <label>
    <input
      type="radio"
      value="Pending"
      checked={status === "Pending"}
      onChange={(e) => setStatus(e.target.value)}
    />
    Pending
  </label>

  <label>
    <input
      type="radio"
      value="Violation"
      checked={status === "Violation"}
      onChange={(e) => setStatus(e.target.value)}
    />
    Violation
  </label>

  <label>
    <input
      type="radio"
      value="Paid"
      checked={status === "Paid"}
      onChange={(e) => setStatus(e.target.value)}
    />
    Paid
  </label>
</div>
      </div>

      <button type="submit">Submit</button>
    </form>
  );
}

export default EntryForm;