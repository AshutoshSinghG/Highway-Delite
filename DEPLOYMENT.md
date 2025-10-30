# Quick Deployment Guide

## 📋 Prerequisites

- GitHub account
- MongoDB Atlas account (free tier)
- Render account (free tier)
- Vercel account (free tier)

---

## 🗄️ Step 1: MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free account
3. Create a new cluster (choose free tier M0)
4. Wait for cluster to finish provisioning (~5 minutes)

### Create Database User
1. Go to "Database Access" → "Add New Database User"
2. Username: `bookit_admin`
3. Password: Generate secure password
4. Database User Privileges: "Atlas admin"
5. Click "Add User"

### Whitelist IP Address
1. Go to "Network Access" → "Add IP Address"
2. Click "Allow Access from Anywhere" (0.0.0.0/0)
3. Click "Confirm"

### Get Connection String
1. Go to "Database" → "Connect"
2. Choose "Connect your application"
3. Copy the connection string
4. Replace `<password>` with your actual password
5. Save this connection string for backend deployment

---

## 🔧 Step 2: Backend Deployment (Render)

1. **Push code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy on Render**
   - Go to [Render Dashboard](https://dashboard.render.com)
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure service:
     - **Name**: `bookit-backend`
     - **Region**: Singapore (or closest to your MongoDB)
     - **Branch**: `main`
     - **Root Directory**: `backend`
     - **Environment**: `Node`
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`

3. **Add Environment Variables**
   Click "Advanced" → "Add Environment Variable":
   ```
   MONGODB_URI=<your-mongodb-connection-string>
   NODE_ENV=production
   PORT=5000
   ```

4. **Deploy**
   - Click "Create Web Service"
   - Wait for build to complete (2-3 minutes)
   - Note your backend URL: `https://bookit-backend.onrender.com`

5. **Verify Deployment**
   - Visit: `https://bookit-backend.onrender.com/api/v1/health`
   - Should see: `{"success":true,"message":"Server is running"}`

---

## 🎨 Step 3: Frontend Deployment (Vercel)

### Method 1: Using Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   cd frontend
   vercel
   ```

3. **Follow prompts**:
   - Set up and deploy? Yes
   - Which scope? Your account
   - Link to existing project? No
   - Project name: bookit-frontend
   - Directory: ./frontend
   - Override settings? Yes
   - Development Command: npm run dev
   - Output Directory: dist

4. **Add Environment Variable**
   - Go to Vercel Dashboard → Your Project → Settings → Environment Variables
   - Add:
     ```
     VITE_API_URL=https://bookit-backend.onrender.com/api/v1
     ```

5. **Redeploy**
   ```bash
   vercel --prod
   ```

### Method 2: Using Vercel Dashboard

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New" → "Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

5. Add Environment Variable:
   ```
   VITE_API_URL=https://bookit-backend.onrender.com/api/v1
   ```

6. Click "Deploy"

---

## 🗄️ Step 4: Seed Database

1. **Update MongoDB connection in backend/.env**

2. **Seed data**
   ```bash
   cd backend
   npm install
   node data/seedData.js
   ```

   Or run from your local machine:
   ```bash
   npm run seed
   ```

3. **Verify data**
   Visit: `https://bookit-backend.onrender.com/api/v1/experiences`
   Should see 6 experiences

---

## ✅ Step 5: Configure CORS

Update `backend/server.js` to allow your Vercel domain:

```javascript
app.use(cors({
  origin: [
    'https://bookit-frontend.vercel.app',
    'http://localhost:3000'
  ],
  credentials: true
}));
```

Redeploy backend if needed.

---

## 🧪 Step 6: Test Deployment

1. Visit your frontend URL
2. Browse experiences
3. Click "View Details" on any experience
4. Select a date and time slot
5. Fill in booking details
6. Apply promo code (try: SAVE10)
7. Confirm booking
8. Verify confirmation page shows booking reference

---

## 🔍 Troubleshooting

### Backend Issues

**Error: Cannot connect to MongoDB**
- Verify connection string is correct
- Check IP is whitelisted in MongoDB Atlas
- Ensure database user has correct permissions

**CORS Error**
- Update CORS settings in backend/server.js
- Add Vercel domain to allowed origins
- Redeploy backend

### Frontend Issues

**API not loading**
- Verify VITE_API_URL is set correctly
- Check backend is running
- Inspect browser console for errors

**Build fails**
- Check Node.js version (v18+ required)
- Verify all dependencies are in package.json
- Review build logs in Vercel dashboard

---

## 📊 Post-Deployment Checklist

- [ ] Backend health check returns 200
- [ ] Frontend loads without errors
- [ ] Experiences are displayed
- [ ] Booking flow works end-to-end
- [ ] Promo codes are validated
- [ ] Confirmation page shows booking reference
- [ ] Database is seeded with sample data
- [ ] CORS is properly configured
- [ ] Environment variables are set

---

## 🎉 Success!

Your BookIt application is now live!

- **Frontend**: https://bookit-frontend.vercel.app
- **Backend**: https://bookit-backend.onrender.com
- **API Docs**: https://bookit-backend.onrender.com/api/v1/health

---

## 🔄 Future Updates

To deploy updates:
1. Push changes to GitHub
2. Render and Vercel automatically redeploy
3. Wait for build to complete

---

**Need Help?** Check the main README.md for detailed documentation.

