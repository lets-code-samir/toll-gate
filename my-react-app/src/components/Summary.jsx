
import "./Summary.css";

function Summary({ vehicles }) {
  const total = vehicles.length;

  const paid = vehicles.filter(v => v.status === "Paid").length;
  const pending = vehicles.filter(v => v.status === "Pending").length;
  const violation = vehicles.filter(v => v.status === "Violation").length;

  const getRevenue = (v) => {
    if (v.official) return 0;
    if (v.status !== "Paid") return 0;

    if (v.type === "Car") return 5;
    if (v.type === "Bike") return 2;
    if (v.type === "Truck") return 10;

    return 0;
  };

  const revenue = vehicles.reduce(
    (sum, v) => sum + getRevenue(v),
    0
  );

  return (
    <div className="summary-container">
      <div className="card total">Total Vehicles: {total}</div>
      <div className="card paid">Paid Vehicles: {paid}</div>
      <div className="card pending">Pending Vehicles: {pending}</div>
      <div className="card violation">Violation Vehicles: {violation}</div>
      <div className="card revenue">Revenue: ${revenue}</div>
    </div>
  );
}

export default Summary;