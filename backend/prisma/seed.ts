import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Seed routes
  const routes = [
    {
      routeId: 'R001',
      year: 2024,
      ghgIntensity: 91.0,
      vesselType: 'Container',
      fuelType: 'HFO',
      fuelConsumption: 5000,
      distance: 12000,
      totalEmissions: 4500,
      isBaseline: true,
    },
    {
      routeId: 'R002',
      year: 2024,
      ghgIntensity: 88.0,
      vesselType: 'BulkCarrier',
      fuelType: 'LNG',
      fuelConsumption: 4800,
      distance: 11500,
      totalEmissions: 4200,
      isBaseline: false,
    },
    {
      routeId: 'R003',
      year: 2024,
      ghgIntensity: 93.5,
      vesselType: 'Tanker',
      fuelType: 'MGO',
      fuelConsumption: 5100,
      distance: 12500,
      totalEmissions: 4700,
      isBaseline: false,
    },
    {
      routeId: 'R004',
      year: 2025,
      ghgIntensity: 89.2,
      vesselType: 'RoRo',
      fuelType: 'HFO',
      fuelConsumption: 4900,
      distance: 11800,
      totalEmissions: 4300,
      isBaseline: false,
    },
    {
      routeId: 'R005',
      year: 2025,
      ghgIntensity: 90.5,
      vesselType: 'Container',
      fuelType: 'LNG',
      fuelConsumption: 4950,
      distance: 11900,
      totalEmissions: 4400,
      isBaseline: false,
    },
  ];

  for (const route of routes) {
    await prisma.route.create({ data: route });
  }

  console.log('Seeded 5 routes');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
