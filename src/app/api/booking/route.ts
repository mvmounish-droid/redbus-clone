import { db } from '@/lib/db';
import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { routeId, passengerName, passengerAge, passengerGender, passengerPhone, passengerEmail, seatNumbers, totalFare, travelDate } = body;

    if (!routeId || !passengerName || !passengerAge || !passengerGender || !seatNumbers || !totalFare) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Verify route exists and get busId
    const route = await db.route.findUnique({
      where: { id: routeId },
      include: { bus: true },
    });

    if (!route) {
      return NextResponse.json({ error: 'Route not found' }, { status: 404 });
    }

    // Check seat availability
    const seatNumbersList = seatNumbers.split(',').map((s: string) => s.trim());
    const seats = await db.seat.findMany({
      where: {
        busId: route.busId,
        seatNumber: { in: seatNumbersList },
      },
    });

    if (seats.length !== seatNumbersList.length) {
      return NextResponse.json({ error: 'Some seats not found' }, { status: 404 });
    }

    const unavailableSeats = seats.filter((s) => !s.isAvailable);
    if (unavailableSeats.length > 0) {
      return NextResponse.json(
        { error: `Seats ${unavailableSeats.map((s) => s.seatNumber).join(', ')} are already booked` },
        { status: 400 }
      );
    }

    // Generate booking reference
    const bookingRef = `RB${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

    // Create booking
    const booking = await db.booking.create({
      data: {
        bookingRef,
        routeId,
        passengerName,
        passengerAge,
        passengerGender,
        passengerPhone: passengerPhone || '',
        passengerEmail: passengerEmail || '',
        seatNumbers,
        totalFare,
        travelDate,
        status: 'confirmed',
        paymentMethod: 'Online',
      },
      include: {
        route: {
          include: {
            bus: {
              include: { operator: true },
            },
          },
        },
      },
    });

    // Mark seats as booked
    for (const seatNumber of seatNumbersList) {
      await db.seat.updateMany({
        where: { busId: route.busId, seatNumber },
        data: { isAvailable: false },
      });
    }

    return NextResponse.json({
      id: booking.id,
      bookingRef: booking.bookingRef,
      passengerName: booking.passengerName,
      passengerAge: booking.passengerAge,
      passengerGender: booking.passengerGender,
      passengerPhone: booking.passengerPhone,
      passengerEmail: booking.passengerEmail,
      seatNumbers: booking.seatNumbers,
      totalFare: booking.totalFare,
      travelDate: booking.travelDate,
      status: booking.status,
      bookingDate: booking.bookingDate,
      paymentMethod: booking.paymentMethod,
      route: {
        fromCity: booking.route.fromCity,
        toCity: booking.route.toCity,
        departureTime: booking.route.departureTime,
        arrivalTime: booking.route.arrivalTime,
        duration: booking.route.duration,
        bus: {
          name: booking.route.bus.name,
          type: booking.route.bus.type,
          operator: {
            name: booking.route.bus.operator.name,
            rating: booking.route.bus.operator.rating,
          },
        },
      },
    });
  } catch (error) {
    console.error('Error creating booking:', error);
    return NextResponse.json({ error: 'Failed to create booking' }, { status: 500 });
  }
}
