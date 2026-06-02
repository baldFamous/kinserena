import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY || "re_dummy_key");

export async function sendAppointmentApprovalEmail({ to, name, date, service }) {
  if (!process.env.RESEND_API_KEY) {
    console.log("No RESEND_API_KEY configured. Mocking email send to:", to);
    return { success: true, mocked: true };
  }

  try {
    const data = await resend.emails.send({
      from: "Kinesiología <onboarding@resend.dev>", // Resend test domain
      to: [to],
      subject: "¡Tu cita ha sido confirmada!",
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden;">
          <div style="background-color: #0f766e; padding: 24px; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 24px;">Cita Confirmada</h1>
          </div>
          <div style="padding: 24px; color: #374151;">
            <p style="font-size: 16px;">Hola <strong>${name}</strong>,</p>
            <p style="font-size: 16px;">Nos complace informarte que tu cita para <strong>${service}</strong> ha sido confirmada.</p>
            
            <div style="background-color: #f3f4f6; padding: 16px; border-radius: 6px; margin: 24px 0;">
              <p style="margin: 0 0 8px 0;"><strong>Servicio:</strong> ${service}</p>
              <p style="margin: 0;"><strong>Fecha Preferida:</strong> ${date}</p>
            </div>
            
            <p style="font-size: 16px;">Nos pondremos en contacto contigo pronto para los detalles exactos del horario. Si tienes alguna duda, no dudes en responder a este correo.</p>
            
            <p style="margin-top: 32px; font-size: 14px; color: #6b7280;">
              Saludos cordiales,<br/>
              El equipo de Kinesiología
            </p>
          </div>
        </div>
      `,
    });

    return { success: true, data };
  } catch (error) {
    console.error("Error sending email:", error);
    return { success: false, error };
  }
}

export async function sendNewAppointmentAdminEmail({ name, phone, email, date, service }) {
  if (!process.env.RESEND_API_KEY || !process.env.ADMIN_EMAIL) {
    console.log("No RESEND_API_KEY or ADMIN_EMAIL configured. Mocking admin email for new appointment.");
    return { success: true, mocked: true };
  }

  try {
    const data = await resend.emails.send({
      from: "Notificaciones <onboarding@resend.dev>",
      to: [process.env.ADMIN_EMAIL],
      subject: "🔔 Nueva solicitud de cita médica",
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden;">
          <div style="background-color: #2563eb; padding: 24px; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 24px;">Nueva Cita Solicitada</h1>
          </div>
          <div style="padding: 24px; color: #374151;">
            <p style="font-size: 16px;">Has recibido una nueva solicitud de cita médica en tu sitio web.</p>
            
            <div style="background-color: #f3f4f6; padding: 16px; border-radius: 6px; margin: 24px 0;">
              <p style="margin: 0 0 8px 0;"><strong>Paciente:</strong> ${name}</p>
              <p style="margin: 0 0 8px 0;"><strong>Teléfono:</strong> ${phone}</p>
              <p style="margin: 0 0 8px 0;"><strong>Correo:</strong> ${email}</p>
              <p style="margin: 0 0 8px 0;"><strong>Servicio:</strong> ${service}</p>
              <p style="margin: 0;"><strong>Fecha Preferida:</strong> ${date}</p>
            </div>
            
            <p style="font-size: 16px;">Ingresa a tu <a href="${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/admin" style="color: #2563eb; text-decoration: underline;">Panel de Administración</a> para aprobarla o rechazarla.</p>
          </div>
        </div>
      `,
    });

    return { success: true, data };
  } catch (error) {
    console.error("Error sending admin email:", error);
    return { success: false, error };
  }
}
