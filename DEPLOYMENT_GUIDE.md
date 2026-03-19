# Architecture & Deployment Guide

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                             │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  React Frontend (Port 3000)                              │   │
│  ├──────────────────────────────────────────────────────────┤   │
│  │  • Login/Register Pages                                  │   │
│  │  • Dashboard (Lead List + Analytics)                     │   │
│  │  • Navigation & Routing                                  │   │
│  │  • Axios HTTP Client                                     │   │
│  │  • Context API (Auth State)                              │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              ↓
                        HTTP/HTTPS
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                    API LAYER (CORS Enabled)                     │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Express.js API Server (Port 5000)                       │   │
│  ├──────────────────────────────────────────────────────────┤   │
│  │  Routes:                                                  │   │
│  │  • POST /api/auth/register                               │   │
│  │  • POST /api/auth/login                                  │   │
│  │  • GET  /api/auth/me (Protected)                         │   │
│  │  • GET  /api/leads (Protected)                           │   │
│  │  • POST /api/leads (Protected)                           │   │
│  │  • PUT  /api/leads/:id (Protected)                       │   │
│  │  • PATCH /api/leads/:id/status                           │   │
│  │  • DELETE /api/leads/:id                                 │   │
│  │  • GET /api/leads/analytics (Protected)                  │   │
│  │                                                            │   │
│  │  Middleware:                                              │   │
│  │  • JWT Verification                                       │   │
│  │  • Role-based Authorization                               │   │
│  │  • Error Handling                                         │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              ↓
                        MongoDB Protocol
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                    DATA LAYER                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  MongoDB Database                                        │   │
│  ├──────────────────────────────────────────────────────────┤   │
│  │  Collections:                                            │   │
│  │  • users (with auth & role)                              │   │
│  │  • leads (with full CRM fields)                          │   │
│  │                                                            │   │
│  │  Indexes:                                                │   │
│  │  • email (unique on users)                               │   │
│  │  • status, source (on leads)                             │   │
│  │  • createdAt (sorting)                                   │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

## 🔐 Authentication Flow

```
User                Frontend              Backend              Database
 │                    │                     │                    │
 ├─ Inputs credentials │                     │                    │
 │                    │                     │                    │
 │                    ├─ POST /auth/register │                    │
 │                    ├────────────────────→ │                    │
 │                    │                     ├─ Hash Password      │
 │                    │                     ├─ Create User ────→ ├─ Save to MongoDB
 │                    │                     │                    │
 │                    │                     ← Generate JWT ──────┤
 │                    │ ← JWT Token ────────┤                    │
 │                    │                     │                    │
 │                    ├─ Store in localStorage
 │                    │                     │
 └─────────────────────────────────────────────────────────────┘

Authenticated Requests:
 │                    │                     │
 ├─ Make Request      │                     │
 │                    ├─ GET /api/leads ────→ ├─ Verify JWT
 │                    │ (Header: Bearer JWT) │
 │                    │                     ├─ Check Role
 │                    │                     ├─ Query DB ────────→ ├─ Return Data
 │                    │ ← Response Data ──────┤                    │
 │                    │                     │                    │
 └─────────────────────────────────────────────────────────────┘
```

## 📦 Data Flow

### Creating a Lead
```
User Form Input
       ↓
Frontend: Validation
       ↓
Axios POST /api/leads
       ↓
Backend: Verify JWT Token
       ↓
Validate Input Data
       ↓
Check Duplicate Email
       ↓
Create Lead Document
       ↓
MongoDB Insert
       ↓
Return Lead Object
       ↓
Frontend: Update State
       ↓
React Re-render (Show New Lead in Table)
```

### Filtering Leads
```
User Input (Status/Source/Search)
       ↓
Frontend: Build Query String
       ↓
Axios GET /api/leads?status=new&source=website
       ↓
Backend: Parse Query Parameters
       ↓
Build MongoDB Query
       ↓
Execute Aggregation Pipeline
       ↓
Apply Pagination
       ↓
Sort by CreatedAt
       ↓
Return Filtered Results
       ↓
Frontend: Update Table Display
```

## 🚀 Local Development Architecture

```
┌─────────────────────────────────────┐
│    Your Computer (Localhost)        │
│                                     │
│  Terminal 1              Terminal 2 │
│  ┌─────────────────┐   ┌─────────────┐
│  │ Backend:        │   │ Frontend:   │
│  │ npm run dev     │   │ npm start   │
│  │ Port: 5000      │   │ Port: 3000  │
│  │ • Express API   │   │ • React Dev │
│  │ • Hot Reload    │   │ • Hot Reload│
│  │ • Nodemon       │   │ • Webpack   │
│  └─────────────────┘   └─────────────┘
│          ↓                    ↑
│          └────────────────────┘
│         HTTP Request/Response
│
│  Terminal 3
│  ┌─────────────────┐
│  │ MongoDB:        │
│  │ mongod          │
│  │ Port: 27017     │
│  │ • Local DB      │
│  └─────────────────┘
│          ↑
│         TCP
│          │
│  Backend Server
└─────────────────────────────────────┘

Browser (http://localhost:3000)
        ↓
    React App
        ├─ Sends API calls to Backend
        └─ Displays Real-time Dashboard
```

## 🌐 Production Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                    PRODUCTION DEPLOYMENT                     │
├──────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │ CDN (Netlify/Vercel)               Port 443            │ │
│  │ • React Frontend Bundle            https://app.com     │ │
│  │ • Static Assets (JS, CSS)                              │ │
│  │ • Automatic SSL/TLS                                    │ │
│  │ • Global Distribution               ↑                  │ │
│  └─────────────────────────────────────┬──────────────────┘ │
│                                         │   HTTPS            │
│                                         │                    │
│  ┌─────────────────────────────────────┴──────────────────┐ │
│  │ API Server (Heroku/AWS/Railway) Port 443             │ │
│  │ • Node.js + Express                https://api.com    │ │
│  │ • Horizontal Scaling                                  │ │
│  │ • Load Balancing                     ↓                │ │
│  │ • Error Tracking                                      │ │
│  │ • Performance Monitoring             │   TCP           │ │
│  └─────────────────────────────────────┬──────────────────┘ │
│                                         │                    │
│  ┌─────────────────────────────────────┴──────────────────┐ │
│  │ Database (MongoDB Atlas)           Cloud              │ │
│  │ • Managed MongoDB                                      │ │
│  │ • Replicas & Backup                                   │ │
│  │ • IP Whitelisting                                     │ │
│  │ • Encryption at Rest & In Transit                     │ │
│  │ • Regular Backups                                      │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                               │
└──────────────────────────────────────────────────────────────┘
```

## 📊 Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String ("admin" | "user"),
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Leads Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  phone: String,
  source: String ("website"|"linkedin"|"referral"|"event"|"other"),
  status: String ("new"|"contacted"|"qualified"|"converted"|"lost"),
  company: String,
  notes: String,
  followUpDate: Date,
  assignedTo: ObjectId (ref: User),
  conversionValue: Number,
  createdAt: Date,
  updatedAt: Date,
  
  // Indexes:
  // email
  // status
  // source
  // createdAt (descending)
}
```

## 🚀 Deployment Steps

### Step 1: Prepare for Production

**Backend:**
```bash
# Set environment variables in production
PORT=443
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
JWT_SECRET=random-secure-key-64-characters-minimum
NODE_ENV=production
```

**Frontend:**
```bash
# Build production bundle
npm run build

# This creates a dist/ or build/ folder with optimized files
```

### Step 2: Deploy Backend

Using **Heroku** (example):
```bash
# Install Heroku CLI
# Login to Heroku
heroku login

# Create app
heroku create faculty-radar-crm-api

# Add MongoDB Atlas URI
heroku config:set MONGODB_URI=mongodb+srv://...
heroku config:set JWT_SECRET=your-secret

# Deploy
git push heroku main
```

Using **Railway** (recommended):
```bash
# Connect GitHub repo
# Select backend folder
# Railway automatically detects Node.js
# Deploys on git push
```

Using **AWS**:
```bash
# Create EC2 instance
# Install Node.js
# Install PM2 for process management
# Setup SSL with Let's Encrypt
# Configure auto-restart
```

### Step 3: Deploy Frontend

Using **Netlify**:
```bash
# Connect GitHub repo
# Netlify auto-detects React
# Builds and deploys on git push
# Automatic HTTPS
# No additional configuration
```

Using **Vercel**:
```bash
# Similar to Netlify
# Excellent React/Next.js support
# One-click deployments
# Environment variables in dashboard
```

### Step 4: Update DNS & API Endpoints

**Update frontend API URL:**
```javascript
// In frontend/.env
REACT_APP_API_URL=https://api.yourdomain.com/api
```

**Configure domain:**
- Point domain to frontend CDN
- Point api.yourdomain.com to backend

### Step 5: Monitor & Maintain

**Set up monitoring:**
- Error tracking (Sentry)
- Performance monitoring (DataDog)
- Database monitoring (MongoDB Atlas)
- Uptime monitoring (UptimeRobot)

**Regular maintenance:**
- Review logs
- Update dependencies
- Backup database
- Monitor performance

## 🔒 Production Security Checklist

- [x] Use environment variables for secrets
- [x] Enforce HTTPS only
- [x] Set HTTP security headers
- [x] Enable CORS only for trusted domains
- [x] Implement rate limiting
- [x] Use strong JWT secrets
- [x] Hash passwords with bcrypt
- [x] Validate all inputs
- [x] Sanitize database queries
- [x] Enable MongoDB IP whitelist
- [x] Regular database backups
- [x] Monitor for suspicious activity

## 📈 Scaling Considerations

### Horizontal Scaling
```
Load Balancer
    ↓
┌─────┬─────┬─────┐
│API-1│API-2│API-3│ (Multiple backend instances)
└─────┴─────┴─────┘
    ↓
MongoDB Atlas (handles auto-scaling)
    ↓
Read Replicas (for heavy traffic)
```

### Performance Optimization
- Add database indexes
- Implement caching (Redis)
- Optimize API queries
- Compress HTTP responses
- Use CDN for frontend
- Enable database query optimization

## 💾 Backup & Recovery

```
Daily Automatic Backups (MongoDB Atlas)
        ↓
    Backup Snapshots
        ↓
    Geographic Redundancy
        ↓
    Point-in-time Recovery Available
```

## 📞 Support During Deployment

**Common production issues:**

1. **Database Connection Timeout**
   - Check MongoDB Atlas IP whitelist
   - Verify connection string

2. **API 502 Bad Gateway**
   - Check backend server status
   - Review server logs
   - Check memory usage

3. **Frontend shows "Cannot reach API"**
   - Verify CORS settings
   - Check API domain in environment variables
   - Verify API is running

4. **Database slow queries**
   - Check indexes
   - Review query patterns
   - Add MongoDB Analytics

---

**Your app is ready for production deployment!** 🚀
