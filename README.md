# Swastha MVP



## Features

- Patient registration/login
- Therapist registration/login
- Admin verifies therapists
- Patient views only verified therapists
- Patient books appointments
- Patient/therapist chat using stored messages
- Mock AI session summary
- Dashboard with appointment history
- Calming UI colors: mint, sage, sky, lavender and cream

## Demo Accounts

After running backend seed:

```txt
Admin: admin@swastha.com / 123456
Patient: patient@swastha.com / 123456
Therapist: therapist@swastha.com / 123456
```

## Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# update MONGO_URI if needed
npm run seed
npm run dev
```

Backend runs at:

```txt
http://localhost:5000
```

## Frontend Setup

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

Frontend runs at:

```txt
http://localhost:3000
```

## Demo Flow

1. Start backend and frontend.
2. Login as admin.
3. Go to Admin page and verify therapist.
4. Login as patient.
5. Open Therapists page and book a session.
6. Open Dashboard.
7. Open Chat and send messages.
8. Return to Dashboard and generate AI Summary.

## Notes

- AI summary is currently a mock generator so the project runs without API keys.
- For real AI, replace the summary logic in `backend/routes/appointmentRoutes.js` with OpenAI/Gemini API call.
- Chat is database-stored MVP chat, not Socket.io real-time chat.
