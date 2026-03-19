# 🚀 Quick Start Guide - CLIENT-LEAD-MANAGEMENT

## Installation Steps

### Step 1: Prepare Your Environment
1. Ensure you have Node.js installed (v14+)
2. Install MongoDB locally or set up MongoDB Atlas account
3. Have VS Code ready

### Step 2: Backend Setup (Terminal 1)

```bash
# Navigate to backend
cd backend

# Install all dependencies
npm install

# Create your .env file
# On Windows:
copy .env.example .env

# Edit .env and set:
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/faculty-radar-crm
# JWT_SECRET=your-secret-key-change-this-in-production
# NODE_ENV=development

# Start the backend server
npm run dev
```

**Expected Output:**
```
Server running on port 5000
MongoDB connected successfully
```

### Step 3: MongoDB Setup (Terminal 2 - if using local)

```bash
# Start MongoDB (Windows)
mongod

# Or start MongoDB service (if installed as service)
# No additional command needed - it starts automatically
```

**Expected Output:**
```
[initandlisten] waiting for connections on port 27017
```

### Step 4: Frontend Setup (Terminal 3)

```bash
# Navigate to frontend
cd frontend

# Install all dependencies
npm install

# Create your .env file
# On Windows:
copy .env.example .env

# Start React development server
npm start
```

**Expected Output:**
```
Compiled successfully!
You can now view faculty-radar-crm-frontend in the browser.
Open http://localhost:3000
```

## ✅ Verification Checklist

- [ ] Backend running on http://localhost:5000
- [ ] MongoDB connected (or Atlas connected)
- [ ] Frontend running on http://localhost:3000
- [ ] Can see login screen in browser
- [ ] Backend health check: http://localhost:5000/api/health returns JSON

## 🔐 First Time Login

### Create Your First Account

1. **Open** http://localhost:3000 in your browser
2. **Click** "Register here" link
3. **Fill in the form:**
   - Full Name: Your name
   - Email: your-email@example.com
   - Password: secure-password-123
4. **Click Register**
5. **Auto-logged in** - You'll see the dashboard

### Make Your Account Admin (Optional)

To grant admin privileges to your account:

1. Open MongoDB client (MongoDB Compass or command line)
2. Connect to your database
3. Navigate to `faculty-radar-crm` database → `users` collection
4. Find your user document
5. Change `role` from `"user"` to `"admin"`
6. Save and refresh the browser

## 📊 Testing the System

### Add Your First Lead

1. Click **"+ New Lead"** button
2. Fill in the form:
   - **Name**: John Smith
   - **Email**: john@company.com
   - **Phone**: (555) 123-4567
   - **Company**: Acme Corporation
   - **Source**: Website
   - **Notes**: Interested in enterprise package
3. Click **Submit**

### Update Lead Status

1. Find the lead in the table
2. Click the **Status dropdown**
3. Change from "new" → "contacted"
4. Status updates immediately

### View Analytics

Check the dashboard top section for:
- **Total Leads**: Count of all leads
- **Converted**: Number of converted leads
- **Conversion Rate**: Percentage
- **Total Value**: Revenue from conversions

## 🔧 Troubleshooting

### "Cannot GET /api/health"
- Backend not running or wrong port
- Check Terminal 1 - run `npm run dev` again

### "Failed to connect to MongoDB"
- MongoDB not running
- Check MONGODB_URI in .env
- For local: start mongod in Terminal 2

### "Cannot reach backend from frontend"
- Check CORS is enabled in server.js
- Verify backend port is 5000
- Check REACT_APP_API_URL in frontend .env

### "Module not found" errors
- Run `npm install` in the problematic folder
- Delete node_modules and package-lock.json, then retry

## 📁 File Structure Summary

```
FACULTY_RADAR/
├── backend/
│   ├── models/           → Database schemas
│   ├── controllers/      → Business logic
│   ├── routes/           → API endpoints
│   ├── middleware/       → Auth protection
│   └── server.js         → Main file
│
└── frontend/
    ├── src/
    │   ├── components/   → React components
    │   ├── services/     → API & auth
    │   ├── App.js        → Main file
    │   └── index.js      → Entry point
    └── public/
        └── index.html    → HTML template
```

## 🎯 Key Features to Try

1. **Lead Management**
   - Create new leads
   - Search by name/email
   - Filter by status or source
   - Update lead information
   - Delete leads

2. **Analytics**
   - View total leads count
   - Check conversion rate
   - See breakdown by source
   - Track total revenue

3. **Status Pipeline**
   - Track leads through sales funnel
   - Update status as they progress
   - Analyze conversion metrics

## 🚀 Next: Deploy to Production

Once comfortable with local development:

1. **Backend Deployment**: Heroku, AWS, or Railway
2. **Frontend Deployment**: Netlify, Vercel, or GitHub Pages
3. **Database**: MongoDB Atlas (cloud)
4. **Update environment variables**: Use production secrets

## 📚 Additional Resources

- Express.js Docs: https://expressjs.com/
- React Docs: https://react.dev/
- MongoDB Docs: https://docs.mongodb.com/
- JWT Guide: https://jwt.io/

## 💡 Tips for Success

- Keep terminals organized (label them mentally)
- Refresh browser if changes don't appear
- Check browser console for frontend errors
- Check terminal for backend errors
- Commit to GitHub frequently

---

**You're all set! Start with adding a few leads and exploring the dashboard.** 🎉
