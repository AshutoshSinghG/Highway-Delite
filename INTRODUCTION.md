# BookIt: Experiences & Slots

## 🎯 Project Overview

**BookIt** is a complete full-stack booking web application built with the MERN stack. Users can explore travel experiences, view available time slots, apply promo codes, and complete bookings with real-time availability checking.

---

## 🏗️ Architecture

```
┌─────────────────┐
│   Frontend      │
│  React + TS     │
│  TailwindCSS    │
│  Port: 3000     │
└────────┬────────┘
         │
         │ HTTP/REST
         │
┌────────▼────────┐
│   Backend       │
│  Node + Express │
│  Port: 5000     │
└────────┬────────┘
         │
         │ Mongoose
         │
┌────────▼────────┐
│   MongoDB       │
│   Atlas Cloud   │
└─────────────────┘
```

---

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **React Router** - Navigation
- **Axios** - API calls

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **express-validator** - Validation

### Deployment
- **Render** - Backend hosting
- **Vercel** - Frontend hosting
- **MongoDB Atlas** - Cloud database

---

## 📁 Project Structure

```
BookIt/
├── backend/                  # Backend API
│   ├── config/              # Configuration
│   ├── controllers/         # Business logic
│   ├── models/              # Database models
│   ├── routes/              # API routes
│   ├── middleware/          # Custom middleware
│   ├── utils/               # Utilities
│   └── data/                # Seed data
│
├── frontend/                 # Frontend app
│   └── src/
│       ├── components/      # Reusable components
│       ├── pages/           # Page components
│       ├── services/        # API services
│       ├── config/          # Configuration
│       └── types/           # TypeScript types
│
├── logs/                     # Log files
├── Documentation/
│   ├── README.md            # Main docs
│   ├── QUICKSTART.md        # Quick setup
│   ├── DEPLOYMENT.md        # Deployment guide
│   └── ...
└── Configuration files
```

---

## 🎨 Features

### 1. Experience Browsing
- Grid layout with cards
- Image, title, location, price
- "View Details" button

### 2. Experience Details
- Large image
- Full description
- Date selection (5 dates)
- Time slots with capacity
- Real-time availability

### 3. Booking System
- User form (name, email)
- Promo code support
- Price breakdown
- Subtotal + Tax - Discount
- Duplicate prevention

### 4. Confirmation
- Success/failure states
- Booking reference ID
- Navigation controls

---

## 🔑 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/health` | Health check |
| GET | `/api/v1/experiences` | List experiences |
| GET | `/api/v1/experiences/:id` | Get details |
| POST | `/api/v1/bookings` | Create booking |
| POST | `/api/v1/promo/validate` | Validate code |

---

## 🚀 Getting Started

### Quick Start
```bash
# Backend
cd backend && npm install && npm run dev

# Frontend  
cd frontend && npm install && npm run dev

# Visit http://localhost:3000
```

### With Helper Scripts
```bash
# Windows
run.bat

# Mac/Linux
./run.sh
```

---

## 📊 Sample Data

6 pre-loaded experiences:
1. Kayaking (Udupi)
2. Nandi Hills Sunrise (Bangalore)
3. Coffee Trail (Coorg)
4. Kayaking (Udupi, Karnataka)
5. Boat Cruise (Sunderban)
6. Bunjee Jumping (Manali)

4 promo codes:
- SAVE10, DISCOUNT20, WELCOME50, SUMMER15

---

## 🎯 User Flow

```
Home → Browse Experiences
  ↓
Details → Select Date & Time
  ↓
Checkout → Enter Details & Promo
  ↓
Result → Confirmation
```

---

## 📚 Documentation

| File | Purpose |
|------|---------|
| **START_HERE.md** | Begin here! |
| **QUICKSTART.md** | 5-minute setup |
| **README.md** | Complete guide |
| **DEPLOYMENT.md** | Production deploy |
| **FINAL_CHECKLIST.md** | Verify features |

---

## 🔒 Security

- Input validation
- Email format check
- MongoDB injection prevention
- CORS configuration
- Environment variables
- Duplicate booking check

---

## 📈 Scalability

Future enhancements:
- Microservices
- Redis caching
- Payment gateway
- Docker containers
- Load balancing
- Monitoring & logging

---

## ✅ Requirements Met

- [x] MERN stack
- [x] TypeScript frontend
- [x] TailwindCSS styling
- [x] MongoDB Atlas
- [x] RESTful API
- [x] Slot booking
- [x] Promo codes
- [x] Validation
- [x] Error handling
- [x] Responsive design
- [x] Deployment ready
- [x] Documentation

---

## 🎉 Project Status

**Status**: ✅ PRODUCTION READY

All features implemented and tested!

---

## 📞 Support

- Check README.md for troubleshooting
- Review QUICKSTART.md for setup issues
- See DEPLOYMENT.md for deployment help

---

**Built with ❤️ for BookIt Assignment**

**Ready to explore, book, and travel!** 🌍✨

