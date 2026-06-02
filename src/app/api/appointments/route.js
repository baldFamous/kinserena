import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { sendNewAppointmentAdminEmail } from "@/lib/email";

export async function GET() {
  try {
    const cookieStore = await cookies();
    if (!cookieStore.has("admin_auth")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const appointments = await prisma.appointment.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(appointments);
  } catch (error) {
    console.error("Failed to fetch appointments:", error);
    return NextResponse.json(
      { error: "Failed to fetch appointments" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, phone, email, service, date } = body;

    if (!name || !phone || !email) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const appointment = await prisma.appointment.create({
      data: {
        name,
        phone,
        email,
        service: service || "Evaluación General",
        date: date || "Lo antes posible",
      },
    });

    // Notify Admin asynchronously
    sendNewAppointmentAdminEmail({
      name: appointment.name,
      phone: appointment.phone,
      email: appointment.email,
      date: appointment.date,
      service: appointment.service,
    });

    return NextResponse.json(appointment, { status: 201 });
  } catch (error) {
    console.error("Failed to create appointment:", error);
    return NextResponse.json(
      { error: "Failed to create appointment" },
      { status: 500 }
    );
  }
}
