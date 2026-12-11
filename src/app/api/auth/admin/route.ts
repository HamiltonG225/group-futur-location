export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { SignJWT } from 'jose';

const DEFAULT_ADMIN_EMAIL = 'admin@groupfutur.ci';
const DEFAULT_ADMIN_PASS = 'Admin2026!';
const JWT_SECRET = process.env.JWT_SECRET || 'group-futur-secret-key-2026-abidjan-secure-jwt-token';

/**
 * Assure que l'administrateur par défaut existe toujours dans la base de données.
 * Utile sur Neon / Vercel si la base de données n'a pas encore été seedée ou a été réinitialisée.
 */
async function ensureDefaultAdminExists() {
  try {
    const existing = await prisma.user.findUnique({
      where: { email: DEFAULT_ADMIN_EMAIL },
    });

    if (!existing) {
      const hashedPassword = await bcrypt.hash(DEFAULT_ADMIN_PASS, 10);
      return await prisma.user.create({
        data: {
          email: DEFAULT_ADMIN_EMAIL,
          password: hashedPassword,
          name: 'Administrateur Group Futur',
          role: 'ADMIN',
        },
      });
    }

    return existing;
  } catch (err) {
    console.error('Erreur lors de la vérification de l\'admin par défaut:', err);
    return null;
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json({ error: 'Email et mot de passe requis' }, { status: 400 });
    }

    // Si on tente de se connecter avec l'email admin par défaut, on s'assure qu'il existe
    if (email.trim().toLowerCase() === DEFAULT_ADMIN_EMAIL.toLowerCase()) {
      await ensureDefaultAdminExists();
    }

    let user = await prisma.user.findUnique({
      where: { email: email.trim().toLowerCase() },
    });

    if (!user) {
      return NextResponse.json({ error: 'Identifiants invalides' }, { status: 401 });
    }

    const passwordValid = await bcrypt.compare(password, user.password);
    if (!passwordValid || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Identifiants invalides' }, { status: 401 });
    }

    const token = await new SignJWT({ sub: user.id, role: user.role, email: user.email })
      .setProtectedHeader({ alg: 'HS256' })
      .setIssuedAt()
      .setExpirationTime('12h')
      .sign(new TextEncoder().encode(JWT_SECRET));

    return NextResponse.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Erreur login admin:', error);
    return NextResponse.json({ error: 'Erreur serveur lors de la connexion' }, { status: 500 });
  }
}
