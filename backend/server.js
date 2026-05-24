const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

app.get("/vehicles", (req, res) => {
  const vehicles = JSON.parse(
    fs.readFileSync("vehicles.json")
  );

  res.json(vehicles);
});

app.post("/vehicles", (req, res) => {
  const newVehicle = req.body;

  let vehicles = JSON.parse(
    fs.readFileSync("vehicles.json")
  );

  vehicles.push(newVehicle);

  fs.writeFileSync(
    "vehicles.json",
    JSON.stringify(vehicles, null, 2)
  );

  res.json(newVehicle);
});

app.listen(3000, () => {
  console.log("server running");
});