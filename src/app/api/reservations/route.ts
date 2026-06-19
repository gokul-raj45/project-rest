import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const reservationSchema = z.object({
  name: z.string().min(2),
  phone: z.string().regex(/^[6-9]\d{9}$/),
  email: z.string().email().optional().or(z.literal('')),
  date: z.string().min(1),
  time: z.string().min(1),
  guests: z.number().min(1).max(20),
  specialRequests: z.string().optional(),
});

// In-memory store (replace with DB in production)
const reservations: Array<{
  id: string;
  name: string;
  phone: string;
  email?: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
  status: string;
  createdAt: string;
}> = [];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = reservationSchema.parse(body);

    const reservation = {
      id: `res_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
      ...data,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    reservations.push(reservation);

    // In production: send confirmation SMS/email here
    // await sendConfirmationSMS(data.phone, reservation);
    // await sendConfirmationEmail(data.email, reservation);

    return NextResponse.json(
      { success: true, message: 'Reservation submitted successfully', reservation },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, message: 'Validation failed', errors: error.errors },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  // Basic auth check (use proper auth in production)
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.ADMIN_SECRET || 'dev-secret'}`) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  return NextResponse.json({ success: true, reservations });
}
