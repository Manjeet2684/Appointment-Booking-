const form = document.querySelector("#bookingForm");
const bookButton = document.querySelector("#bookButton");
const requestBody = document.querySelector("#requestBody");
const responseBody = document.querySelector("#responseBody");
const requestState = document.querySelector("#requestState");
const responseStatus = document.querySelector("#responseStatus");
const successCard = document.querySelector("#successCard");
const confirmationId = document.querySelector("#confirmationId");
const successName = document.querySelector("#successName");

const appointment = {
  doctorId: "DOC-001",
  patientId: "PAT-001",
  appointmentDate: "2026-12-18",
  appointmentTime: "10:30",
  durationMinutes: 30,
  status: "PENDING"
};

function showJson(element, value) {
  element.textContent = JSON.stringify(value, null, 2);
}

function setRequestState(message, color) {
  requestState.textContent = message;
  requestState.style.color = color || "#91a0b9";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const patient = {
    name: document.querySelector("#patientName").value.trim(),
    email: document.querySelector("#patientEmail").value.trim(),
    phone: document.querySelector("#patientPhone").value.trim(),
    reason: document.querySelector("#reason").value.trim()
  };

  const payload = { ...appointment, patient };
  showJson(requestBody, payload);
  responseBody.textContent = "// Sending POST /api/appointments ...";
  responseStatus.textContent = "PENDING";
  responseStatus.style.color = "#f3c66b";
  setRequestState("Request in progress…", "#f3c66b");
  bookButton.disabled = true;
  bookButton.querySelector("span:first-child").textContent = "Sending request…";

  let result;
  let usedFallback = false;
  try {
    // On Vercel this reaches the real serverless API function.
    const response = await fetch("/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const body = await response.json();
    if (!response.ok) throw new Error(body.message || "The API request failed.");
    result = body;
    responseStatus.textContent = String(response.status) + " " + response.statusText;
  } catch (error) {
    // Keeps the static demo usable on simple local servers without Vercel Functions.
    if (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:") {
      usedFallback = true;
      result = {
        success: true,
        message: "Appointment confirmed in local demo mode.",
        appointmentId: "APT-DEMO-" + Date.now().toString().slice(-6),
        appointment: { ...payload, status: "CONFIRMED" },
        mode: "LOCAL_SIMULATION"
      };
      responseStatus.textContent = "200 OK · LOCAL";
    } else {
      responseStatus.textContent = "ERROR";
      responseBody.textContent = JSON.stringify({ success: false, message: error.message }, null, 2);
      setRequestState("Request failed", "#ff8c8c");
      bookButton.disabled = false;
      bookButton.querySelector("span:first-child").textContent = "Try again";
      return;
    }
  }

  showJson(responseBody, result);
  setRequestState(usedFallback ? "Local simulation completed" : "API request completed", "#54d6a2");
  responseStatus.style.color = "#54d6a2";
  successName.textContent = patient.name.split(/\s+/)[0];
  confirmationId.textContent = result.appointmentId || "APT-2026-001";
  successCard.hidden = false;
  successCard.scrollIntoView({ behavior: "smooth", block: "center" });
  bookButton.querySelector("span:first-child").textContent = "Appointment confirmed";
});

document.querySelector("#resetButton").addEventListener("click", () => {
  successCard.hidden = true;
  form.reset();
  document.querySelector("#patientName").value = "Jordan Davis";
  document.querySelector("#patientEmail").value = "jordan.davis@example.com";
  document.querySelector("#patientPhone").value = "+91 98765 43210";
  document.querySelector("#reason").value = "Routine health consultation";
  showJson(requestBody, appointment);
  responseBody.textContent = "// API response will appear here after booking.";
  responseStatus.textContent = "—";
  responseStatus.style.color = "#6f819e";
  setRequestState("Waiting for request");
  bookButton.disabled = false;
  bookButton.querySelector("span:first-child").textContent = "Confirm appointment";
});
