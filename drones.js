let drones = [];
const droneCount = 10;
const minSeparation = 0.002; 

function resetDrones() {
  drones.forEach(d => map.removeLayer(d.marker));
  drones = [];
}

function initDrones() {
  resetDrones();
  const center = map.getCenter();

  for (let i = 0; i < droneCount; i++) {
    // Large exploration area
    const latOffset = (Math.random() - 0.5) * 0.25;
    const lngOffset = (Math.random() - 0.5) * 0.25;

    const marker = L.circleMarker(
      [center.lat + latOffset, center.lng + lngOffset],
      { radius: 4, color: "red", fillColor: "red", fillOpacity: 0.5 }
    ).addTo(map);

    drones.push({
      id: i + 1,
      marker,
      position: marker.getLatLng(),
      fitness: 0
    });
  }
}
