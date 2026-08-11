import { PrismaClient } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';

const prisma = new PrismaClient();

async function main() {
  // Create Cities
  const cities = [
    { name: 'Mumbai', state: 'Maharashtra' },
    { name: 'Delhi', state: 'Delhi' },
    { name: 'Bangalore', state: 'Karnataka' },
    { name: 'Chennai', state: 'Tamil Nadu' },
    { name: 'Hyderabad', state: 'Telangana' },
    { name: 'Pune', state: 'Maharashtra' },
    { name: 'Ahmedabad', state: 'Gujarat' },
    { name: 'Jaipur', state: 'Rajasthan' },
    { name: 'Kolkata', state: 'West Bengal' },
    { name: 'Goa', state: 'Goa' },
    { name: 'Coimbatore', state: 'Tamil Nadu' },
    { name: 'Vizag', state: 'Andhra Pradesh' },
    { name: 'Mysore', state: 'Karnataka' },
    { name: 'Surat', state: 'Gujarat' },
    { name: 'Indore', state: 'Madhya Pradesh' },
    { name: 'Nagpur', state: 'Maharashtra' },
    { name: 'Trivandrum', state: 'Kerala' },
    { name: 'Mangalore', state: 'Karnataka' },
    { name: 'Bhopal', state: 'Madhya Pradesh' },
    { name: 'Lucknow', state: 'Uttar Pradesh' },
  ];

  for (const city of cities) {
    await prisma.city.upsert({
      where: { name: city.name },
      update: {},
      create: city,
    });
  }

  // Create Bus Operators
  const operatorsData = [
    { name: 'RedBus Travels', rating: 4.5 },
    { name: 'VRL Travels', rating: 4.3 },
    { name: 'SRS Travels', rating: 4.1 },
    { name: 'KPN Travels', rating: 4.2 },
    { name: 'Orange Travels', rating: 3.9 },
    { name: 'Neeta Travels', rating: 4.4 },
    { name: 'Paulo Travels', rating: 4.0 },
    { name: 'Jabbar Travels', rating: 3.8 },
    { name: 'Kallada Travels', rating: 4.3 },
    { name: 'Sharma Travels', rating: 4.1 },
  ];

  const operators: Record<string, string> = {};
  for (const op of operatorsData) {
    const created = await prisma.busOperator.create({ data: op });
    operators[op.name] = created.id;
  }

  // Bus types and amenities
  const busTypes = ['AC Sleeper', 'AC Semi-Sleeper', 'Non-AC Sleeper', 'Volvo Multi-Axle', 'AC Seater', 'Luxury'];
  const amenitiesList = [
    ['WiFi', 'Charging Point', 'Water Bottle', 'Blanket', 'Pillow'],
    ['WiFi', 'Charging Point', 'Water Bottle'],
    ['Charging Point', 'Water Bottle', 'TV'],
    ['WiFi', 'Charging Point', 'Blanket', 'Pillow', 'Snacks'],
    ['WiFi', 'Charging Point', 'Water Bottle', 'Emergency Exit'],
    ['WiFi', 'Charging Point', 'Water Bottle', 'Blanket', 'Pillow', 'Meals'],
  ];

  // Route definitions with multiple operators
  const routeDefinitions = [
    { from: 'Mumbai', to: 'Pune', durations: ['3h 30m', '4h 00m', '3h 45m', '4h 15m'], prices: [450, 550, 650, 800, 350, 500] },
    { from: 'Mumbai', to: 'Goa', durations: ['10h 00m', '11h 00m', '12h 30m'], prices: [1200, 1500, 1800, 900, 1400, 2000] },
    { from: 'Bangalore', to: 'Chennai', durations: ['6h 00m', '7h 00m', '6h 30m'], prices: [700, 850, 1000, 550, 900, 1200] },
    { from: 'Bangalore', to: 'Mysore', durations: ['3h 00m', '3h 30m', '2h 45m'], prices: [300, 400, 500, 250, 350, 600] },
    { from: 'Bangalore', to: 'Hyderabad', durations: ['8h 00m', '9h 00m', '10h 00m'], prices: [900, 1100, 1300, 750, 1000, 1500] },
    { from: 'Delhi', to: 'Jaipur', durations: ['5h 00m', '5h 30m', '6h 00m'], prices: [500, 600, 750, 400, 650, 900] },
    { from: 'Delhi', to: 'Lucknow', durations: ['8h 00m', '9h 00m', '10h 00m'], prices: [800, 1000, 1200, 650, 900, 1400] },
    { from: 'Chennai', to: 'Coimbatore', durations: ['7h 00m', '8h 00m', '7h 30m'], prices: [600, 750, 900, 500, 700, 1100] },
    { from: 'Hyderabad', to: 'Vizag', durations: ['10h 00m', '11h 00m', '12h 00m'], prices: [900, 1100, 1300, 750, 1000, 1500] },
    { from: 'Pune', to: 'Hyderabad', durations: ['8h 00m', '9h 00m', '10h 00m'], prices: [800, 1000, 1200, 650, 900, 1400] },
    { from: 'Ahmedabad', to: 'Surat', durations: ['4h 00m', '4h 30m', '5h 00m'], prices: [350, 450, 550, 280, 400, 650] },
    { from: 'Kolkata', to: 'Bhopal', durations: ['16h 00m', '18h 00m'], prices: [1500, 1800, 1200, 2000] },
    { from: 'Chennai', to: 'Trivandrum', durations: ['12h 00m', '14h 00m'], prices: [1100, 1400, 900, 1600] },
    { from: 'Bangalore', to: 'Mangalore', durations: ['7h 00m', '8h 00m'], prices: [600, 800, 500, 1000] },
    { from: 'Nagpur', to: 'Pune', durations: ['10h 00m', '11h 00m'], prices: [900, 1100, 750, 1300] },
  ];

  const departureTimes = ['06:00', '07:30', '09:00', '10:30', '12:00', '14:00', '16:00', '18:00', '20:00', '21:30', '22:00', '23:30'];
  const operatorNames = Object.keys(operators);

  // Generate today and next 7 days
  const today = new Date();
  const dates: string[] = [];
  for (let i = 0; i < 8; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    dates.push(d.toISOString().split('T')[0]);
  }

  let busCount = 0;
  for (const routeDef of routeDefinitions) {
    // Create 4-6 buses per route
    const numBuses = 4 + Math.floor(Math.random() * 3);
    for (let b = 0; b < numBuses; b++) {
      const operatorName = operatorNames[b % operatorNames.length];
      const busType = busTypes[b % busTypes.length];
      const amenities = amenitiesList[b % amenitiesList.length];
      const isSleeper = busType.includes('Sleeper');
      const totalSeats = isSleeper ? 30 : 40;

      const bus = await prisma.bus.create({
        data: {
          name: `${operatorName} - ${routeDef.from} to ${routeDef.to}`,
          type: busType,
          totalSeats,
          operatorId: operators[operatorName],
          amenities: JSON.stringify(amenities),
        },
      });

      // Create seats
      const rows = isSleeper ? 10 : 10;
      const cols = isSleeper ? 3 : 4;
      const seatTypes = ['Window', 'Aisle', 'Middle', 'Aisle'];
      for (let r = 1; r <= rows; r++) {
        for (let c = 1; c <= cols; c++) {
          const seatNumber = `${String.fromCharCode(64 + r)}${c}`;
          await prisma.seat.create({
            data: {
              busId: bus.id,
              seatNumber,
              seatType: seatTypes[c - 1] || 'Aisle',
              row: r,
              col: c,
              isAvailable: Math.random() > 0.35, // 65% available
            },
          });
        }
      }

      // Create routes for each date
      const durationIdx = b % routeDef.durations.length;
      const priceIdx = b % routeDef.prices.length;
      const duration = routeDef.durations[durationIdx];
      const price = routeDef.prices[priceIdx];

      // Parse duration to calculate arrival time
      const durParts = duration.match(/(\d+)h\s*(\d+)m/);
      const durHours = parseInt(durParts?.[1] || '0');
      const durMins = parseInt(durParts?.[2] || '0');

      for (const date of dates) {
        const depTime = departureTimes[b % departureTimes.length];
        const [depH, depM] = depTime.split(':').map(Number);
        let arrH = depH + durHours;
        let arrM = depM + durMins;
        if (arrM >= 60) { arrH += Math.floor(arrM / 60); arrM = arrM % 60; }
        arrH = arrH % 24;
        const arrivalTime = `${String(arrH).padStart(2, '0')}:${String(arrM).padStart(2, '0')}`;

        await prisma.route.create({
          data: {
            busId: bus.id,
            fromCity: routeDef.from,
            toCity: routeDef.to,
            departureTime: depTime,
            arrivalTime,
            duration,
            price,
            availableDate: date,
            isActive: true,
          },
        });
      }
      busCount++;
    }
  }

  console.log(`Created ${busCount} buses with routes, seats, and schedules across ${routeDefinitions.length} city pairs`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
