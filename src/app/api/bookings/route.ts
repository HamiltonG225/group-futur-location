export const dynamic = 'force-dynamic';
import { PrismaClient } from '@prisma/client';
import { NextResponse } from 'next/server';

const prisma = new PrismaClient();

function generateBookingCode(): string {
  const year = new Date().getFullYear();
  const random = Math.random().toString(36).substr(2, 6).toUpperCase();
  return `GF-${year}-${random}`;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      vehicleId,
      startDate,
      endDate,
      customerName,
      customerPhone,
      customerEmail,
      pickupLocation,
      dropoffLocation,
      withDriver,
      paymentMethod,
    } = body;

    // Validation
    if (!vehicleId || !startDate || !endDate || !customerName || !customerPhone || !customerEmail) {
      return NextResponse.json({ error: 'Champs obligatoires manquants' }, { status: 400 });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (start >= end) {
      return NextResponse.json({ error: 'La date de retour doit être postérieure à la date de départ' }, { status: 400 });
    }

    // Check conflicts
    const conflict = await prisma.booking.findFirst({
      where: {
        vehicleId,
        status: { notIn: ['CANCELLED', 'COMPLETED'] },
        OR: [
          { startDate: { lte: end }, endDate: { gte: start } }
        ]
      }
    });

    if (conflict) {
      return NextResponse.json({ error: 'Véhicule déjà réservé sur ces dates' }, { status: 409 });
    }

    const vehicle = await prisma.vehicle.findUnique({ where: { id: vehicleId } });
    if (!vehicle) {
      return NextResponse.json({ error: 'Véhicule non trouvé' }, { status: 404 });
    }

    const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 3600 * 24));
    const rate = withDriver ? vehicle.withDriverRate : vehicle.dailyRate;
    const totalPrice = days * rate;

    const booking = await prisma.booking.create({
      data: {
        bookingCode: generateBookingCode(),
        vehicleId,
        startDate: start,
        endDate: end,
        customerName,
        customerPhone,
        customerEmail,
        pickupLocation: pickupLocation || 'Agence Group Futur - Cocody',
        dropoffLocation: dropoffLocation || 'Agence Group Futur - Cocody',
        withDriver: withDriver || false,
        options: '',
        totalPrice,
        paymentMethod: paymentMethod || 'ON_SITE',
        status: 'PENDING',
      }
    });

    return NextResponse.json(booking);
  } catch (error) {
    console.error('Booking error:', error);
    return NextResponse.json({ error: 'Erreur serveur lors de la réservation' }, { status: 500 });
  }
}

export async function GET() {
  const bookings = await prisma.booking.findMany({
    include: { vehicle: true },
    orderBy: { createdAt: 'desc' }
  });
  return NextResponse.json(bookings);
}
