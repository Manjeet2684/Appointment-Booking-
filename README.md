# CarePoint — Appointment Booking Demo

A responsive appointment-booking presentation project with one doctor profile, one patient form, and one fixed appointment slot.

## Demo details

- **Doctor:** Dr. Aisha Mehta — General Physician
- **Patient:** Jordan Davis (editable demo details)
- **Single slot:** Friday, 18 December 2026 · 10:30 AM–11:00 AM
- **Consultation fee:** ₹500
- **Frontend:** HTML, CSS and vanilla JavaScript
- **API:** Vercel Serverless Function at `POST /api/appointments`

## Deploy on Vercel

1. Import this GitHub repository into Vercel.
2. Keep the project settings at their defaults (no build command and no output directory are required).
3. Deploy. Vercel serves `index.html` as the static frontend and exposes `api/appointments.js` at `/api/appointments`.
4. Open the site and click **Confirm appointment**. The API Console displays the POST payload and the JSON response with HTTP 201.

## Run locally

For the complete API flow, use the Vercel CLI:

```bash
npm install -g vercel
vercel dev
```

Then open the local URL printed by the CLI.

The frontend also has a local simulation fallback when served through a basic static server. That fallback is only for presentation; it does not call the API function.

## Important demo limitation

This project is intentionally a showcase, not a production booking system. The serverless endpoint validates the fixed demo slot and returns a confirmation response, but it does not save appointments to a database, send notifications, process payments, or prevent concurrent bookings across deployments. Patient details are not persisted.
