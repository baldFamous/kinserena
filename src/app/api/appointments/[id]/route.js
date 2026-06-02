import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { sendAppointmentApprovalEmail } from "@/lib/email";

export async function PATCH(request, props) {
  try {
    const cookieStore = await cookies();
    if (!cookieStore.has("admin_auth")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const params = await props.params;
    const id = params.id;
    const body = await request.json();
    const { status } = body;

    if (!["APPROVED", "REJECTED"].includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    const appointment = await prisma.appointment.update({
      where: { id },
      data: { status },
    });

    if (status === "APPROVED") {
      // Send email notification to the patient
      await sendAppointmentApprovalEmail({
        to: appointment.email,
        name: appointment.name,
        date: appointment.date,
        service: appointment.service,
      });
    }

    return NextResponse.json(appointment);
  } catch (error) {
    console.error("Failed to update appointment:", error);
    return NextResponse.json(
      { error: "Failed to update appointment" },
      { status: 500 }
    );
  }
}
