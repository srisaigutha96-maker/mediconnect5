# MediConnect - Healthcare Appointment & Pharmacy System

A comprehensive MERN stack healthcare platform for managing doctor appointments, patient records, and pharmacy services.

## ✨ Features

- **Patient Module**: Book appointments, view medical history, manage prescriptions
- **Doctor Module**: Manage patients, schedules, accept/reject appointments
- **Email Notifications**: Automated emails for appointment confirmations/rejections
- **Real-time Updates**: Socket.io for instant notifications
- **Secure Authentication**: JWT-based auth with role-based access control

## 🛠️ Tech Stack

**Frontend:**
- React.js with Vite
- TailwindCSS for styling
- Axios for API calls
- Socket.io-client

**Backend:**
- Node.js & Express
- MongoDB with Mongoose
- JWT Authentication
- Nodemailer for emails
- Socket.io for real-time features

## 📋 Prerequisites

- Node.js (v14+ recommended)
- MongoDB (local or MongoDB Atlas)
- Gmail account (for email notifications)

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/burgulasaigeethika-creator/mediconnect-updated.git
cd mediconnect-updated
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create `.env` file in `backend` directory:
```bash
cp .env.example .env
```

Update `.env` with your credentials:
```env
# Required
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/mediconnect
JWT_SECRET=your-super-secret-jwt-key-change-this
FRONTEND_URL=http://localhost:3000

# Email (Gmail)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-gmail-app-password
CONTACT_EMAIL=your-contact-email@gmail.com
```

**Getting Gmail App Password:**
1. Enable 2-Step Verification on your Google Account
2. Go to https://myaccount.google.com/apppasswords
3. Generate an App Password for "Mail"
4. Use that password in `SMTP_PASS`

Start backend:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm run dev
```

Frontend will run on `http://localhost:3000`

## 📂 Project Structure
```
mediconnect-updated/
├── backend/
│   ├── config/          # Configuration files
│   ├── controllers/     # Request handlers
│   ├── middleware/      # Auth, validation, error handling
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── services/        # Email service
│   └── server.js        # Entry point
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── context/     # Context providers
│   │   └── App.jsx      # Main app component
│   └── package.json
└── README.md
```

## 🔐 Default Credentials

After seeding the database, you can login with:

**Doctor:**
- Email: priya.singh@mediconnect.com
- Password: password123

**Patient:**
- Register a new account through the UI

## 🗄️ Database Seeding (Optional)

Seed the database with sample doctors:
```bash
cd backend
node seedDoctors.js
```

## 📧 Email Configuration

The system sends automated emails for:
- Appointment confirmations
- Appointment rejections
- OTP verification
- Contact form submissions

Make sure to configure SMTP settings in `.env` for emails to work.

## 🌐 API Endpoints

**Authentication:**
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user

**Appointments:**
- `GET /api/appointments/my` - Get user appointments
- `POST /api/appointments` - Book appointment
- `PATCH /api/appointments/:id/cancel` - Cancel appointment

**Doctor Dashboard:**
- `GET /api/doctor/patients` - Get doctor's patients
- `PATCH /api/doctor/patients/:id/accept` - Accept patient
- `PATCH /api/doctor/patients/:id/reject` - Reject patient

**Doctors:**
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:id` - Get doctor details

## 🐛 Troubleshooting

**Port already in use:**
```bash
# Change PORT in backend/.env to different port (e.g., 5000)
```

**MongoDB connection error:**
```bash
# Make sure MongoDB is running:
mongod

# Or use MongoDB Atlas connection string in MONGO_URI
```

**Emails not sending:**
```bash
# Verify Gmail app password is correct
# Check SMTP settings in .env
# Enable "Less secure app access" if using old Gmail accounts
```

## 📝 License

MIT

## 👥 Contributors

- Sai Geethika Burugula

## 🔗 Links

- Repository: https://github.com/burgulasaigeethika-creator/mediconnect-updated
- Issues: https://github.com/burgulasaigeethika-creator/mediconnect-updated/issues

---

**Note**: This is a development build. For production deployment, update security settings, use environment-specific configurations, and enable HTTPS.