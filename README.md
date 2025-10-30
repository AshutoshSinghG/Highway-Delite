# BookIt: Experiences & Slots 🚀

A complete full-stack booking web application built with the MERN stack for exploring and booking travel experiences with available time slots.

## 📚 Quick Navigation

- **[START_HERE.md](START_HERE.md)** - Begin your journey here!
- **[QUICKSTART.md](QUICKSTART.md)** - 5-minute setup guide
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Deploy to production
- **[FINAL_CHECKLIST.md](FINAL_CHECKLIST.md)** - Verify all features
- **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Technical overview
- **[INTRODUCTION.md](INTRODUCTION.md)** - Project introduction

---

## 🎯 Project Overview

BookIt is a **MERN stack application** where users can:
- 📱 Browse travel experiences in a responsive grid layout
- 🔍 View detailed information with images and descriptions
- 📅 Select available dates and time slots
- 💰 Apply promo codes for discounts
- ✅ Book experiences with real-time availability checking
- 🎉 Receive confirmation with booking reference

---

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **express-validator** - Input validation
- **dotenv** - Environment variables
- **CORS** - Cross-origin support

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **TailwindCSS** - Utility-first CSS
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client

### Deployment
- **MongoDB Atlas** - Cloud database
- **Render** - Backend hosting
- **Vercel** - Frontend hosting

---

## 📋 Prerequisites

- Node.js v18 or higher
- MongoDB Atlas account (free tier works)
- npm or yarn package manager
- Modern web browser

---

## ⚡ Quick Start

### 1. Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
echo "PORT=5000" > .env
echo "MONGODB_URI=YOUR_MONGODB_CONNECTION_STRING" >> .env
echo "NODE_ENV=development" >> .env

# Seed database with sample data
npm run seed

# Start development server
npm run dev
```

✅ Backend running at http://localhost:5000

### 2. Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create .env file
echo "VITE_API_URL=http://localhost:5000/api/v1" > .env

# Start development server
npm run dev
```

✅ Frontend running at http://localhost:3000

### 3. Open Browser

Visit **http://localhost:3000** and start booking!

---

## 🏗️ Project Structure

```
BookIt/
├── backend/                      # Backend API
│   ├── config/                   # Database configuration
│   │   └── database.js
│   ├── controllers/              # Business logic
│   │   ├── bookingController.js
│   │   ├── experienceController.js
│   │   └── promoController.js
│   ├── models/                   # Database models
│   │   ├── Booking.js
│   │   └── Experience.js
│   ├── routes/                   # API routes
│   │   ├── bookingRoutes.js
│   │   ├── experienceRoutes.js
│   │   └── promoRoutes.js
│   ├── middleware/               # Custom middleware
│   │   └── errorHandler.js
│   ├── utils/                    # Utility functions
│   │   └── promoCodes.js
│   ├── data/                     # Seed data
│   │   └── seedData.js
│   ├── server.js                 # Entry point
│   └── package.json
│
├── frontend/                     # Frontend React app
│   ├── src/
│   │   ├── components/           # Reusable components
│   │   │   ├── Header.tsx
│   │   │   └── ExperienceCard.tsx
│   │   ├── pages/                # Page components
│   │   │   ├── Home.tsx
│   │   │   ├── Details.tsx
│   │   │   ├── Checkout.tsx
│   │   │   └── Result.tsx
│   │   ├── services/             # API services
│   │   │   ├── bookingService.ts
│   │   │   ├── experienceService.ts
│   │   │   └── promoService.ts
│   │   ├── config/               # Configuration
│   │   │   └── api.ts
│   │   ├── types/                # TypeScript types
│   │   │   └── index.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── vercel.json
│
├── logs/                         # Log files
│   ├── server-start.txt
│   ├── frontend-build.txt
│   ├── deploy.txt
│   └── postman-tests.json
│
├── Documentation/
│   ├── START_HERE.md            # Quick start guide
│   ├── QUICKSTART.md            # 5-minute setup
│   ├── DEPLOYMENT.md            # Deployment guide
│   ├── FINAL_CHECKLIST.md       # Features checklist
│   ├── PROJECT_SUMMARY.md       # Technical summary
│   └── INTRODUCTION.md          # Project intro
│
├── LICENSE                       # MIT License
├── README.md                     # This file
├── run.sh                        # Unix/Linux startup script
└── run.bat                       # Windows startup script
```

---

## 🔑 API Endpoints

### Experiences

#### `GET /api/v1/experiences`
Returns all available experiences.

**Response:**
```json
{
  "success": true,
  "count": 6,
  "data": [
    {
      "_id": "65fc12e8",
      "title": "Kayaking",
      "location": "Udupi",
      "price": 999,
      "rating": 4.8,
      "image": "https://images.unsplash.com/..."
    }
  ]
}
```

#### `GET /api/v1/experiences/:id`
Returns detailed experience with available slots.

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "65fc12e8",
    "title": "Kayaking",
    "description": "Curated small-group experience...",
    "slots": [
      {
        "date": "2025-10-22",
        "time": "07:00",
        "booked": false,
        "capacity": 4
      }
    ]
  }
}
```

### Bookings

#### `POST /api/v1/bookings`
Create a new booking.

**Request:**
```json
{
  "experienceId": "65fc12e8",
  "userName": "John Doe",
  "email": "john@example.com",
  "slot": "2025-10-22T07:00:00Z",
  "promoCode": "SAVE10"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Booking confirmed",
  "data": {
    "_id": "...",
    "bookingReference": "A3F9K245",
    "totalAmount": 1058,
    "discount": 106,
    "status": "confirmed"
  }
}
```

### Promo Codes

#### `POST /api/v1/promo/validate`
Validate a promo code.

**Request:**
```json
{ "code": "SAVE10" }
```

**Response:**
```json
{
  "success": true,
  "valid": true,
  "discount": 10
}
```

### Health Check

#### `GET /api/v1/health`
Server health check.

---

## 🗄️ Database Models

### Experience Model
```javascript
{
  title: String,
  description: String,
  location: String,
  price: Number,
  rating: Number,
  image: String,
  slots: [{
    date: String,      // ISO format: YYYY-MM-DD
    time: String,      // 24-hour format: HH:MM
    booked: Boolean,
    capacity: Number
  }]
}
```

### Booking Model
```javascript
{
  experienceId: ObjectId,
  userName: String,
  email: String,
  slot: String,       // ISO datetime
  promoCode: String,
  status: String,     // 'confirmed' | 'failed'
  bookingReference: String,  // Auto-generated
  totalAmount: Number,
  discount: Number,
  createdAt: Date
}
```

---

## 🎨 Features

### User Interface
- ✨ Clean, modern design matching Figma
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎯 Intuitive navigation
- ⚡ Smooth transitions and animations
- 🔄 Loading and error states

### Functionality
- 🔍 Browse experiences in grid layout
- 📋 View detailed information
- 📅 Select from available dates
- ⏰ Choose time slots with capacity display
- 💰 Apply promo codes with discount
- ✅ Complete booking flow
- 🎉 Booking confirmation with reference ID
- 🚫 Prevent duplicate bookings
- ⚡ Real-time availability checking

---

## 🔒 Security Features

- Input validation on all forms
- Email format validation
- MongoDB injection prevention via Mongoose
- CORS configuration
- Environment variable protection
- Duplicate booking prevention
- Real-time slot availability checks

---

## 🧪 Testing

### Manual Testing
Test the complete user flow:
1. Browse experiences on home page
2. Click "View Details" on any experience
3. Select a date and available time slot
4. Click "Confirm" to proceed to checkout
5. Fill in name and email
6. Try applying a promo code (e.g., SAVE10)
7. Submit booking
8. View confirmation page

### Postman Collection
Import `logs/postman-tests.json` into Postman to test all API endpoints.

---

## 📊 Available Promo Codes

For testing purposes:
- **SAVE10** - 10% discount
- **DISCOUNT20** - 20% discount
- **WELCOME50** - 50% discount
- **SUMMER15** - 15% discount

---

## 🌐 Deployment

### Backend (Render)
1. Create account on [Render](https://render.com)
2. New Web Service → Connect GitHub repo
3. Configure:
   - Root Directory: `backend`
   - Build: `npm install`
   - Start: `npm start`
4. Add environment variables
5. Deploy

### Frontend (Vercel)
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `cd frontend && vercel`
3. Add environment variable: `VITE_API_URL`
4. Deploy

See **[DEPLOYMENT.md](DEPLOYMENT.md)** for detailed instructions.

---

## 📈 Scalability Notes

### Future Enhancements

#### Architecture
- **Microservices** - Split into experience, booking, payment, notification services
- **API Gateway** - Centralize API management
- **Message Queue** - Use RabbitMQ/Kafka for async processing

#### Performance
- **Redis Caching** - Cache frequently accessed experiences
- **CDN** - Serve static assets and images
- **Database Indexing** - Optimize query performance
- **Pagination** - For large data sets

#### Integration
- **Payment Gateway** - Razorpay/Stripe integration
- **Email Service** - Send booking confirmations
- **SMS Service** - Booking reminders
- **Analytics** - Track user behavior

#### DevOps
- **Docker** - Containerize applications
- **Kubernetes** - Orchestrate containers
- **CI/CD** - Automated testing and deployment
- **Monitoring** - Application performance monitoring

#### Features
- **Authentication** - JWT-based user authentication
- **Reviews** - User ratings and reviews
- **Admin Dashboard** - Manage experiences and bookings
- **Recommendations** - AI-powered suggestions
- **Multi-language** - i18n support

---

## 🐛 Troubleshooting

### Backend Issues

**MongoDB Connection Failed**
- Verify connection string in `.env`
- Check MongoDB Atlas IP whitelist
- Ensure database user has permissions

**Port Already in Use**
- Change PORT in `.env`
- Kill process: `lsof -ti:5000 | xargs kill -9`

### Frontend Issues

**API Not Loading**
- Verify `VITE_API_URL` in `.env`
- Check backend is running
- Inspect browser console

**Build Fails**
- Check Node.js version (v18+)
- Clear `node_modules` and reinstall
- Review build logs

### General Issues

**Experiences Not Showing**
- Run seed script: `npm run seed`
- Check MongoDB database
- Verify backend API is working

---

## 📞 Support

For help:
1. Check **[QUICKSTART.md](QUICKSTART.md)** for setup issues
2. Review **[README.md](README.md)** troubleshooting section
3. See **[DEPLOYMENT.md](DEPLOYMENT.md)** for deployment help
4. Inspect logs in `logs/` folder

---

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Design inspiration from provided Figma designs
- Unsplash for high-quality images
- MongoDB Atlas for database hosting
- Render and Vercel for hosting services
- Open source community for amazing tools

---

## 🎉 Project Status

**Status**: ✅ PRODUCTION READY

All requirements met and tested!

---

**Built with ❤️ for BookIt Assignment**

**Ready to explore, book, and travel!** 🌍✈️
