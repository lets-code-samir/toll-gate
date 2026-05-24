import { useState, useEffect } from "react";
import EntryForm from "./components/EntryForm";
import VehicleTable from "./components/VehicleTable";
import Summary from "./components/Summary";

function App() {
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/vehicles")
      .then(res => res.json())
      .then(data => setVehicles(data));
  }, []);

  const addVehicle = async (vehicle) => {
    const res = await fetch("http://localhost:3000/vehicles", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(vehicle)
    });

    const newVehicle = await res.json();

    setVehicles([...vehicles, newVehicle]);
  };

  return (
    <div>
      <h1>Toll Gate System 🚧</h1>

      <EntryForm addVehicle={addVehicle} />
      <Summary vehicles={vehicles} />
      <VehicleTable vehicles={vehicles} />
    </div>
  );
}

export default App;