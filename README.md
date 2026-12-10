# CarePoint 2.0 — Appointment Booking Demo

CarePoint is a patient-first appointment-booking demo built with static HTML, CSS, vanilla JavaScript, and Vercel serverless functions.

## Features

- Four doctor profiles: General Physician, Cardiologist, Dermatologist, and Orthopedic.
- Four 30-minute scheduled slots per doctor per day (16 daily schedule entries).
- Rolling 30-day booking window.
- Patient booking with one active appointment per email in the current browser.
- My Appointments: lookup by email, reschedule, and cancel.
- Reschedule history retained in the browser record.
- API Playground: editable HTTP method, relative endpoint, request headers, JSON body, and response status/headers/body/duration.
- Responsive layout and simple navigation.

## Doctor schedules

| Doctor | Specialty | Daily slots |
|---|---|---|
| Dr. Aisha Mehta | General Physician | 09:00, 10:30, 14:00, 16:00 |
| Dr. Rahul Sharma | Cardiologist | 09:30, 11:00, 14:30, 16:30 |
| Dr. Priya Kapoor | Dermatologist | 09:00, 11:30, 13:30, 15:30 |
| Dr. Arjun Verma | Orthopedic | 10:00, 12:00, 14:00, 17:00 |

All times are interpreted in the user's local browser timezone and each consultation is 30 minutes.

## API routes

- `GET /api/doctors` — doctor directory and schedule templates.
- `GET /api/slots?doctorId=DOC-001&date=YYYY-MM-DD` — schedule template for a doctor/date.
- `POST /api/appointments` — validate a booking request and return a demo confirmation.
- `PATCH /api/appointments` — validate a reschedule request.
- `DELETE /api/appointments?id=APT-...` — validate a cancellation request.
- `GET /api/appointments` — returns HTTP 501 with an explanation because records are not stored server-side.

## Run locally

Install the Vercel CLI and run:

```bash
npm install -g vercel
vercel dev
```

Open the local URL printed by Vercel. A plain static server can render the pages, but API-backed booking requires the Vercel development server.

## Demo architecture and limitations

The Vercel functions are stateless. Appointment records, active-slot checks, cancellation status, and reschedule history are stored in the current browser's `localStorage`. The API validates payload shape and supported schedules; after a successful API response, the frontend saves or updates the local record.

This is deliberately a showcase, not a production booking platform:
- Records do not sync across devices, browsers, or users.
- Clearing browser storage removes demo appointments.
- Different browsers can independently book the same schedule slot.
- There is no server-side database, authentication, authorization, email/SMS notification, payment, or distributed concurrency control.
- Email lookup is a demo convenience, not secure patient identity verification.
- The doctor names, schedules, qualifications, and consultation experience are fictional demo data.

Do not enter real patient or medical information.
