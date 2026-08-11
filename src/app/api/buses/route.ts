import { db } from '@/lib/db';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const fromCity = searchParams.get('from');
    const toCity = searchParams.get('to');
    const date = searchParams.get('date');
    const busType = searchParams.get('busType');
    const sortBy = searchParams.get('sortBy') || 'departure';
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    const depTimeStart = searchParams.get('depTimeStart');
    const depTimeEnd = searchParams.get('depTimeEnd');

    if (!fromCity || !toCity || !date) {
      return NextResponse.json({ error: 'Missing required parameters' }, { status: 400 });
    }

    const where: Record<string, unknown> = {
      fromCity,
      toCity,
      availableDate: date,
      isActive: true,
    };

    if (busType && busType !== 'All') {
      where.bus = { ...where.bus as Record<string, unknown>, type: { contains: busType } };
      if (!where.bus) where.bus = { type: { contains: busType } };
    }

    if (minPrice) {
      (where as Record<string, unknown>).price = { ...((where as Record<string, unknown>).price as Record<string, unknown> || {}), gte: parseFloat(minPrice) };
    }
    if (maxPrice) {
      (where as Record<string, unknown>).price = { ...((where as Record<string, unknown>).price as Record<string, unknown> || {}), lte: parseFloat(maxPrice) };
    }
    if (depTimeStart) {
      (where as Record<string, unknown>).departureTime = { ...((where as Record<string, unknown>).departureTime as Record<string, unknown> || {}), gte: depTimeStart };
    }
    if (depTimeEnd) {
      (where as Record<string, unknown>).departureTime = { ...((where as Record<string, unknown>).departureTime as Record<string, unknown> || {}), lte: depTimeEnd };
    }

    // Fix the where clause for bus type
    const finalWhere: Record<string, unknown> = {
      fromCity,
      toCity,
      availableDate: date,
      isActive: true,
    };

    if (busType && busType !== 'All') {
      finalWhere.bus = { type: { contains: busType } };
    }

    const priceFilter: Record<string, unknown> = {};
    if (minPrice) priceFilter.gte = parseFloat(minPrice);
    if (maxPrice) priceFilter.lte = parseFloat(maxPrice);
    if (Object.keys(priceFilter).length > 0) {
      finalWhere.price = priceFilter;
    }

    const timeFilter: Record<string, unknown> = {};
    if (depTimeStart) timeFilter.gte = depTimeStart;
    if (depTimeEnd) timeFilter.lte = depTimeEnd;
    if (Object.keys(timeFilter).length > 0) {
      finalWhere.departureTime = timeFilter;
    }

    const orderBy: Record<string, string> = {};
    if (sortBy === 'price') {
      orderBy.price = 'asc';
    } else if (sortBy === 'rating') {
      orderBy.price = 'asc'; // fallback - we sort by operator rating in code
    } else if (sortBy === 'departure') {
      orderBy.departureTime = 'asc';
    } else if (sortBy === 'duration') {
      orderBy.duration = 'asc';
    }

    const routes = await db.route.findMany({
      where: finalWhere as never,
      include: {
        bus: {
          include: {
            operator: true,
            seats: {
              where: { isAvailable: true },
            },
          },
        },
      },
      orderBy: orderBy as never,
    });

    // Count total available seats per route
    const results = routes.map((route) => ({
      id: route.id,
      fromCity: route.fromCity,
      toCity: route.toCity,
      departureTime: route.departureTime,
      arrivalTime: route.arrivalTime,
      duration: route.duration,
      price: route.price,
      bus: {
        id: route.bus.id,
        name: route.bus.name,
        type: route.bus.type,
        totalSeats: route.bus.totalSeats,
        amenities: JSON.parse(route.bus.amenities || '[]'),
        operator: {
          name: route.bus.operator.name,
          rating: route.bus.operator.rating,
        },
        availableSeats: route.bus.seats.filter((s) => s.isAvailable).length,
      },
    }));

    // Sort by rating if needed
    if (sortBy === 'rating') {
      results.sort((a, b) => b.bus.operator.rating - a.bus.operator.rating);
    }

    return NextResponse.json(results);
  } catch (error) {
    console.error('Error searching buses:', error);
    return NextResponse.json({ error: 'Failed to search buses' }, { status: 500 });
  }
}