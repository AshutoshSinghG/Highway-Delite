# 🚀 START HERE - BookIt Quick Guide

Welcome to **BookIt: Experiences & Slots** - A full-stack booking application!

## 📚 Documentation Overview

Choose the right guide for your needs:

### 1. 🏃‍♂️ **QUICKSTART.md** - Start in 5 Minutes
- Fastest way to get running
- Minimal setup steps
- Perfect for testing locally

### 2. 📖 **README.md** - Complete Documentation
- Full project overview
- API documentation
- Architecture details
- Troubleshooting guide
- Scalability notes

### 3. 🌐 **DEPLOYMENT.md** - Deploy to Production
- MongoDB Atlas setup
- Render backend deployment
- Vercel frontend deployment
- Configuration steps

### 4. ✅ **FINAL_CHECKLIST.md** - Verification
- Complete feature list
- All deliverables
- Project status

### 5. 📊 **PROJECT_SUMMARY.md** - Technical Summary
- Tech stack overview
- Project structure
- Sample data
- Commands reference

---

## ⚡ Get Started in 3 Steps

### 1️⃣ Setup Backend

```bash
cd backend
npm install

# Create .env file
echo "PORT=5000" > .env
echo "MONGODB_URI=YOUR_MONGODB_CONNECTION_STRING" >> .env
echo "NODE_ENV=development" >> .env

# Seed database
npm run seed

# Start server
npm run dev
```

✅ Backend running at http://localhost:5000

### 2️⃣ Setup Frontend

```bash
cd frontend
npm install

# Create .env file
echo "VITE_API_URL=http://localhost:5000/api/v1" > .env

# Start server
npm run dev
```

✅ Frontend running at http://localhost:3000

### 3️⃣ Open Browser

Visit: **http://localhost:3000**

---

## 🎯 Test the Application

1. **Browse** - See 6 experiences on home page
2. **Click** - "View Details" on any experience
3. **Select** - Choose a date and time slot
4. **Book** - Fill in name and email
5. **Promo** - Try code: `SAVE10`
6. **Confirm** - Submit and see confirmation!

---

## 📋 Requirements Checklist

### Prerequisites
- [ ] Node.js v18+ installed
- [ ] MongoDB Atlas account (free)
- [ ] Code editor (VS Code recommended)

### What You Get
- [x] Full backend API (Node.js + Express + MongoDB)
- [x] Complete frontend (React + TypeScript + TailwindCSS)
- [x] Booking system with slots
- [x] Promo code support
- [x] Responsive design
- [x] Error handling
- [x] Form validation
- [x] Production deployment ready
- [x] Comprehensive documentation

---

## 🔗 Important Files

| File | Purpose |
|------|---------|
| `QUICKSTART.md` | 5-minute setup guide |
| `README.md` | Full documentation |
| `DEPLOYMENT.md` | Production deployment |
| `FINAL_CHECKLIST.md` | Features verification |
| `PROJECT_SUMMARY.md` | Technical overview |
| `run.sh` / `run.bat` | Auto-startup scripts |

---

## 🎨 Features

✨ **Browse Experiences** - Grid of travel experiences  
📅 **Slot Selection** - Real-time availability  
💰 **Promo Codes** - Discount system  
✅ **Booking** - Complete booking flow  
📱 **Responsive** - Works on all devices  
🚀 **Production Ready** - Deploy anytime  

---

## 🐛 Having Issues?

1. Check **QUICKSTART.md** for setup help
2. See **README.md** troubleshooting section
3. Verify MongoDB connection string
4. Check ports aren't in use
5. Review logs in `logs/` folder

---

## 📞 Promo Codes for Testing

- `SAVE10` - 10% discount
- `DISCOUNT20` - 20% discount  
- `WELCOME50` - 50% discount
- `SUMMER15` - 15% discount

---

## 🎉 Next Steps

1. ✅ Read QUICKSTART.md
2. ✅ Run locally
3. ✅ Test features
4. ✅ Read README.md
5. ✅ Deploy using DEPLOYMENT.md

---

**Ready to build something amazing!** 🚀

For detailed information, start with **README.md**

