let floodLayer;
let floodRadius = 1500; 

function createFloodArea() {
  if (floodLayer) map.removeLayer(floodLayer);

  const center = map.getCenter();
  floodRadius = 1500;

  floodLayer = L.circle(center, {
    radius: floodRadius,
    color: "#001f3f",
    fillColor: "#001f3f",
    fillOpacity: 0.5
  }).addTo(map);
}

function expandFlood() {
  floodRadius *= 1.3;
  floodLayer.setRadius(floodRadius);
}
