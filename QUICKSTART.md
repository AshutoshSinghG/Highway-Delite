# Quick Start Guide

Get BookIt up and running in 5 minutes!

## 🚀 Prerequisites

- Node.js v18+ installed
- MongoDB Atlas account (free)

## ⚡ Quick Start

### 1. Clone or Download

```bash
cd "path/to/Highway delite"
```

### 2. Backend Setup (Terminal 1)

```bash
cd backend
npm install
```

Create `.env` file:
```bash
# Copy example
cp .env.example .env

# Edit .env and add your MongoDB connection string
```

Start backend:
```bash
npm run dev
```

✅ Backend running at http://localhost:5000

### 3. Frontend Setup (Terminal 2)

```bash
cd frontend
npm install
```

Create `.env` file:
```bash
echo "VITE_API_URL=http://localhost:5000/api/v1" > .env
```

Start frontend:
```bash
npm run dev
```

✅ Frontend running at http://localhost:3000

### 4. Seed Database (Optional)

In backend directory:
```bash
npm run seed
```

This adds 6 sample experiences to your database.

### 5. Open Browser

Visit: http://localhost:3000

---

## 🎯 Test the Application

1. **Browse** - You'll see 6 experiences on the home page
2. **View Details** - Click "View Details" on any experience
3. **Select Slot** - Choose a date and time
4. **Book** - Fill in your details and confirm
5. **Apply Promo** - Try promo codes like `SAVE10`, `DISCOUNT20`

---

## 🐛 Troubleshooting

### Port Already in Use

**Backend (5000):**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

**Frontend (3000):**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### MongoDB Connection Error

1. Get your connection string from MongoDB Atlas
2. Format: `mongodb+srv://username:password@cluster.mongodb.net/bookit`
3. Update `backend/.env` file

### Can't See Experiences

1. Run seed script: `npm run seed` (in backend)
2. Check MongoDB Atlas dashboard
3. Verify backend is running

---

## 📝 Available Promo Codes

- `SAVE10` - 10% off
- `DISCOUNT20` - 20% off
- `WELCOME50` - 50% off
- `SUMMER15` - 15% off

---

## 🔗 Important Links

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api/v1
- **Health Check**: http://localhost:5000/api/v1/health
- **Experiences**: http://localhost:5000/api/v1/experiences

---

## 📚 Next Steps

- Read the full [README.md](README.md) for detailed documentation
- Check [DEPLOYMENT.md](DEPLOYMENT.md) to deploy to production
- Review API documentation in README.md

---

**Need Help?** Check the main README.md for troubleshooting tips!

