export const dynamic = 'force-dynamic';
import { PrismaClient } from '@prisma/client';
import { NextResponse } from 'next/server';

const prisma = new PrismaClient();

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const vehicle = await prisma.vehicle.findUnique({ where: { id } });
    if (!vehicle) {
      return NextResponse.json({ error: 'Véhicule non trouvé' }, { status: 404 });
    }
    return NextResponse.json(vehicle);
  } catch (error) {
    console.error('Error fetching vehicle:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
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

    const vehicle = await prisma.vehicle.update({
      where: { id },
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

    return NextResponse.json(vehicle);
  } catch (error) {
    console.error('Error updating vehicle:', error);
    return NextResponse.json({ error: 'Erreur serveur lors de la modification' }, { status: 500 });
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();

    const vehicle = await prisma.vehicle.update({
      where: { id },
      data: body
    });

    return NextResponse.json(vehicle);
  } catch (error) {
    console.error('Error updating vehicle status:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.vehicle.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting vehicle:', error);
    return NextResponse.json({ error: 'Erreur serveur lors de la suppression' }, { status: 500 });
  }
}