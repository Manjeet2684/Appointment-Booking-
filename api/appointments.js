// Vercel serverless function: POST /api/appointments
// Demo-only endpoint: validates one fixed doctor and one fixed appointment slot.
// It intentionally does not persist patient data to a database.
export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", ["POST"]);
    return response.status(405).json({ success: false, message: "Method not allowed. Use POST." });
  }

  const body = request.body || {};
  const patient = body.patient || {};
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(patient.email || ""));
  const validPhone = String(patient.phone || "").trim().length >= 7;

  if (body.doctorId !== "DOC-001" ||
      body.appointmentDate !== "2026-12-18" ||
      body.appointmentTime !== "10:30" ||
      !String(patient.name || "").trim() ||
      !validEmail ||
      !validPhone) {
    return response.status(400).json({
      success: false,
      message: "Please provide valid patient details for the available appointment slot."
    });
  }

  return response.status(201).json({
    success: true,
    message: "Appointment request accepted. This is a demo confirmation.",
    appointmentId: "APT-" + Date.now().toString(36).toUpperCase(),
    appointment: {
      doctorId: "DOC-001",
      doctorName: "Dr. Aisha Mehta",
      patientId: "PAT-001",
      patientName: patient.name.trim(),
      appointmentDate: "2026-12-18",
      appointmentTime: "10:30",
      durationMinutes: 30,
      status: "CONFIRMED"
    },
    demo: true
  });
}
