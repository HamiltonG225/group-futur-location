import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Clean up
  await prisma.booking.deleteMany()
  await prisma.vehicle.deleteMany()
  await prisma.user.deleteMany()

  // Admin
  const adminPassword = await bcrypt.hash('Admin2026!', 10)
  await prisma.user.create({
    data: {
      email: 'admin@groupfutur.ci',
      password: adminPassword,
      name: 'Administrateur Group Futur',
      role: 'ADMIN',
    },
  })

  // Vehicles with high-res Unsplash photos
  const vehicles = [
    {
      name: 'Mitsubishi L200 Double Cabine',
      brand: 'Mitsubishi',
      model: 'L200',
      year: 2025,
      category: 'Pick-up 4x4',
      transmission: 'Automatique',
      fuelType: 'Diesel',
      seats: 5,
      dailyRate: 60000,
      withDriverRate: 75000,
      imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
      features: 'Transmission 4x4, Climatisation Bi-zone, Bluetooth, Caméra de recul, Robustesse tout-terrain',
      status: 'AVAILABLE',
      licensePlate: 'GF-001-CI',
    },
    {
      name: 'Mercedes-Benz Classe V VIP',
      brand: 'Mercedes-Benz',
      model: 'Classe V',
      year: 2024,
      category: 'Van VIP',
      transmission: 'Automatique',
      fuelType: 'Diesel',
      seats: 7,
      dailyRate: 150000,
      withDriverRate: 165000,
      imageUrl: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
      features: 'Sièges Cuir Luxe, Climatisation arrière, Wi-Fi à bord, Prises 220V, Vitres teintées',
      status: 'AVAILABLE',
      licensePlate: 'GF-002-CI',
    },
    {
      name: 'Toyota Land Cruiser Prado TXL',
      brand: 'Toyota',
      model: 'Prado TXL',
      year: 2025,
      category: 'SUV',
      transmission: 'Automatique',
      fuelType: 'Diesel',
      seats: 7,
      dailyRate: 90000,
      withDriverRate: 105000,
      imageUrl: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=80',
      features: 'Transmission 4x4, 7 Places modulables, Toit ouvrant, Ecran Tactile Carplay, Clim tri-zone',
      status: 'AVAILABLE',
      licensePlate: 'GF-003-CI',
    },
    {
      name: 'Hyundai Tucson N-Line',
      brand: 'Hyundai',
      model: 'Tucson',
      year: 2024,
      category: 'SUV',
      transmission: 'Automatique',
      fuelType: 'Essence',
      seats: 5,
      dailyRate: 45000,
      withDriverRate: 60000,
      imageUrl: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80',
      features: 'Tableau de bord digital, Aide au stationnement, Régulateur adaptatif, Coffre électrique',
      status: 'AVAILABLE',
      licensePlate: 'GF-004-CI',
    },
    {
      name: 'Kia Sportage GT-Line',
      brand: 'Kia',
      model: 'Sportage',
      year: 2024,
      category: 'SUV',
      transmission: 'Automatique',
      fuelType: 'Essence',
      seats: 5,
      dailyRate: 40000,
      withDriverRate: 55000,
      imageUrl: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=800&q=80',
      features: 'Ecran panoramique, Phares Full LED, Caméra 360°, Sièges chauffants, Climatisation',
      status: 'AVAILABLE',
      licensePlate: 'GF-005-CI',
    },
    {
      name: 'Suzuki Dzire Sedan',
      brand: 'Suzuki',
      model: 'Dzire',
      year: 2023,
      category: 'Citadine',
      transmission: 'Manuelle',
      fuelType: 'Essence',
      seats: 5,
      dailyRate: 25000,
      withDriverRate: 40000,
      imageUrl: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80',
      features: 'Faible consommation (5L/100km), Climatisation, Radio Bluetooth, Compacte & Maniable',
      status: 'AVAILABLE',
      licensePlate: 'GF-006-CI',
    },
    {
      name: 'Toyota RAV4 Hybrid',
      brand: 'Toyota',
      model: 'RAV4',
      year: 2024,
      category: 'SUV',
      transmission: 'Automatique',
      fuelType: 'Hybride',
      seats: 5,
      dailyRate: 50000,
      withDriverRate: 65000,
      imageUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80',
      features: 'Motorisation Hybride silencieuse, Safety Sense 2.0, Coffre spacieux 580L',
      status: 'AVAILABLE',
      licensePlate: 'GF-007-CI',
    },
    {
      name: 'Range Rover Sport HSE',
      brand: 'Land Rover',
      model: 'Range Rover Sport',
      year: 2025,
      category: 'SUV',
      transmission: 'Automatique',
      fuelType: 'Diesel',
      seats: 5,
      dailyRate: 140000,
      withDriverRate: 155000,
      imageUrl: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=800&q=80',
      features: 'Suspension pneumatique, Audio Meridian 19 haut-parleurs, Toit panoramique ouvrant',
      status: 'AVAILABLE',
      licensePlate: 'GF-008-CI',
    },
  ]

  for (const v of vehicles) {
    await prisma.vehicle.create({ data: v })
  }

  // Create 2 sample bookings for initial Admin KPIs
  const sampleVehicle = await prisma.vehicle.findFirst({ where: { licensePlate: 'GF-003-CI' } })
  if (sampleVehicle) {
    const today = new Date()
    const nextWeek = new Date(today.getTime() + 5 * 24 * 60 * 60 * 1000)
    await prisma.booking.create({
      data: {
        bookingCode: 'GF-2026-8492',
        vehicleId: sampleVehicle.id,
        customerName: 'Jean-Philippe Kouassi',
        customerPhone: '+2250708091011',
        customerEmail: 'jp.kouassi@gmail.com',
        pickupLocation: 'Aéroport Félix Houphouët-Boigny (FHB)',
        dropoffLocation: 'Abidjan - Cocody Les Deux Plateaux',
        startDate: today,
        endDate: nextWeek,
        withDriver: true,
        options: 'Assurance tous risques, Siège bébé',
        totalPrice: 525000,
        paymentMethod: 'WAVE',
        status: 'CONFIRMED',
      }
    })
  }

  console.log('Seed completed successfully with realistic vehicles and sample bookings!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
