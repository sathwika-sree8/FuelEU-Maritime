import express from 'express';
const app = express();

app.get('/routes', (req, res) => {
  const seed = [
    { routeId: 'R001', vesselType: 'Container', fuelType: 'HFO', year: 2024, ghgIntensity: 91.0, fuelConsumptionT: 5000, distanceKm: 12000, totalEmissionsT: 4500 },
    { routeId: 'R002', vesselType: 'BulkCarrier', fuelType: 'LNG', year: 2024, ghgIntensity: 88.0, fuelConsumptionT: 4800, distanceKm: 11500, totalEmissionsT: 4200 },
  ];
  res.json(seed);
});

app.listen(3000, () => console.log('Test server listening on :3000'));
