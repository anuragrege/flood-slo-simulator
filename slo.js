let iteration = 0;
const maxIterations = 12;

document.getElementById("goBtn").addEventListener("click", () => {
  createFloodArea();
  initDrones();
  iteration = 0;
  runSLO();
});

document.getElementById("expandBtn").addEventListener("click", () => {
  expandFlood();
});

document.getElementById("goAgainBtn").addEventListener("click", () => {
  iteration = 0;
  runSLO();
});

function runSLO() {
  if (iteration >= maxIterations) return;

  const floodCenter = floodLayer.getLatLng();
  const R = floodRadius;

  drones.forEach(drone => {

    const r = Math.random();
    let targetRadius;

    // --- Adaptive zone selection ---
    if (r < 0.5) {
      // 🔵 Boundary patrol (EDGE SURVEY)
      targetRadius = R * (0.85 + Math.random() * 0.15);
    } else if (r < 0.8) {
      // 🟦 Interior coverage
      targetRadius = Math.random() * R * 0.85;
    } else {
      // 🔴 Outside exploration
      targetRadius = R * (1.05 + Math.random() * 0.35);
    }

    const angle = Math.random() * 2 * Math.PI;

    const targetLat =
      floodCenter.lat + (targetRadius / 111111) * Math.cos(angle);

    const targetLng =
      floodCenter.lng +
      (targetRadius /
        (111111 * Math.cos(floodCenter.lat * Math.PI / 180))) *
      Math.sin(angle);

    // SLO adaptive step
    const alpha = 0.12 + Math.random() * 0.22;

    drone.position.lat += alpha * (targetLat - drone.position.lat);
    drone.position.lng += alpha * (targetLng - drone.position.lng);

    // --- Inter-drone repulsion ---
    drones.forEach(other => {
      if (other !== drone) {
        const d = map.distance(drone.position, other.position);
        if (d < 350) {
          drone.position.lat += (Math.random() - 0.5) * 0.0012;
          drone.position.lng += (Math.random() - 0.5) * 0.0012;
        }
      }
    });

    drone.marker.setLatLng(drone.position);

    // --- Fitness (inverse distance to flood boundary) ---
    const distToCenter = map.distance(drone.position, floodCenter);
    const distToFlood = Math.abs(distToCenter - R);
    drone.fitness = 1 / (distToFlood + 1);
  });

  updateFitnessTable();
  iteration++;
  setTimeout(runSLO, 650);
}

function updateFitnessTable() {
  const tbody = document.querySelector("#fitnessTable tbody");
  tbody.innerHTML = "";

  // Sort descending fitness
  const sorted = [...drones].sort((a, b) => b.fitness - a.fitness);

  sorted.forEach(drone => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>Drone ${drone.id}</td>
      <td>${drone.fitness.toFixed(5)}</td>
    `;
    tbody.appendChild(row);
  });
}
