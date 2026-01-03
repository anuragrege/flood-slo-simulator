const locations = {
  "Chennai": [13.0827, 80.2707],
  "Kerala - Aluva": [10.1076, 76.3516],
  "Assam - Guwahati": [26.1445, 91.7362],
  "Bihar - Patna": [25.5941, 85.1376],
  "Mumbai": [19.0760, 72.8777],
  "Uttarakhand - Rishikesh": [30.0869, 78.2676],
  "Odisha - Cuttack": [20.4625, 85.8830],
  "Sundarbans": [21.9497, 89.1833],
  "Godavari Delta": [16.9891, 82.2475],
  "Bangladesh - Sylhet": [24.8949, 91.8687]
};

const map = L.map("map").setView(locations["Chennai"], 12);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap"
}).addTo(map);

const locationSelect = document.getElementById("locationSelect");

for (let loc in locations) {
  const option = document.createElement("option");
  option.value = loc;
  option.textContent = loc;
  locationSelect.appendChild(option);
}

locationSelect.addEventListener("change", () => {
  map.setView(locations[locationSelect.value], 11);
  createFloodArea();
  resetDrones();
});

// Base station
const baseStation = L.marker(locations["Chennai"]).addTo(map)
  .bindPopup("UAV Control Station")
  .openPopup();
