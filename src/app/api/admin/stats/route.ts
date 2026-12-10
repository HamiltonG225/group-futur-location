export const dynamic = 'force-dynamic';
import { PrismaClient } from '@prisma/client';
import { NextResponse } from 'next/server';

const prisma = new PrismaClient();

export async function GET() {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

    const [
      totalRevenue,
      bookingsCount,
      activeRentals,
      availableVehicles,
      monthlyBookings,
      monthlyRevenue,
    ] = await Promise.all([
      prisma.booking.aggregate({
        where: {
          createdAt: { gte: startOfMonth, lte: endOfMonth },
          status: { notIn: ['CANCELLED'] }
        },
        _sum: { totalPrice: true }
      }),
      prisma.booking.count({
        where: {
          createdAt: { gte: startOfMonth, lte: endOfMonth }
        }
      }),
      prisma.booking.count({
        where: {
          status: { in: ['CONFIRMED', 'ACTIVE'] }
        }
      }),
      prisma.vehicle.count({
        where: { status: 'AVAILABLE' }
      }),
      prisma.booking.groupBy({
        by: ['status'],
        where: {
          createdAt: { gte: startOfMonth, lte: endOfMonth }
        },
        _count: true
      }),
      prisma.booking.aggregate({
        where: {
          createdAt: { gte: startOfMonth, lte: endOfMonth },
          status: { notIn: ['CANCELLED'] }
        },
        _sum: { totalPrice: true }
      }),
    ]);

    return NextResponse.json({
      revenue: monthlyRevenue._sum.totalPrice || 0,
      bookingsCount,
      activeRentals,
      availableVehicles,
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}