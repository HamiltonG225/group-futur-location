export const dynamic = 'force-dynamic';
import { PrismaClient } from '@prisma/client';
import { NextResponse } from 'next/server';

const prisma = new PrismaClient();

export async function GET() {
  try {
    const vehicles = await prisma.vehicle.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json(vehicles);
  } catch (error) {
    console.error('Error fetching vehicles:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      name,
      brand,
      model,
      year,
      category,
      transmission,
      fuelType,
      seats,
      dailyRate,
      withDriverRate,
      imageUrl,
      features,
      status,
      licensePlate,
    } = body;

    // Validation
    if (!name || !brand || !model || !year || !category || !transmission || !fuelType || !seats || !dailyRate || !withDriverRate || !imageUrl || !licensePlate) {
      return NextResponse.json({ error: 'Champs obligatoires manquants' }, { status: 400 });
    }

    const vehicle = await prisma.vehicle.create({
      data: {
        name,
        brand,
        model,
        year: parseInt(year),
        category,
        transmission,
        fuelType,
        seats: parseInt(seats),
        dailyRate: parseInt(dailyRate),
        withDriverRate: parseInt(withDriverRate),
        imageUrl,
        features: features || '',
        status: status || 'AVAILABLE',
        licensePlate,
      }
    });

    return NextResponse.json(vehicle, { status: 201 });
  } catch (error) {
    console.error('Error creating vehicle:', error);
    return NextResponse.json({ error: 'Erreur serveur lors de la création' }, { status: 500 });
  }
}