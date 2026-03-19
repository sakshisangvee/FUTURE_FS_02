# Faculty Radar CRM - Mini CRM System

A full-stack business lead management system built with Node.js, Express, MongoDB, and React.

## 🚀 Project Overview

Faculty Radar CRM is a comprehensive lead management dashboard designed for businesses to:
- Track and manage sales leads
- Monitor lead status throughout the sales pipeline
- Store detailed lead information
- View analytics and conversion metrics
- Secure admin access with authentication

## 📋 Features

### Core Features
- ✅ **Lead Management**: Create, read, update, and delete leads
- ✅ **Status Tracking**: Update lead status (new → contacted → qualified → converted/lost)
- ✅ **Lead Details**: Store name, email, phone, company, source, and notes
- ✅ **Secure Authentication**: User registration and login with JWT tokens
- ✅ **Admin Access**: Only authenticated users can access the CRM
- ✅ **Analytics Dashboard**: View total leads, conversion rates, and source breakdown

### Bonus Features
- ✅ **Search & Filter**: Find leads by name, email, status, or source
- ✅ **Pagination**: Handle large datasets efficiently
- ✅ **Timestamps**: Track lead creation and modification dates
- ✅ **Lead Assignment**: Assign leads to team members
- ✅ **Conversion Value Tracking**: Track monetary value of converted leads

## 🛠️ Tech Stack

### Backend
- **Node.js**: Runtime environment
- **Express.js**: Web framework and API server
- **MongoDB**: NoSQL database for storing leads
- **Mongoose**: MongoDB ODM for schema and validation
- **JWT**: JSON Web Tokens for authentication
- **bcryptjs**: Password hashing and security

### Frontend
- **React 18**: Modern UI framework
- **React Router v6**: Client-side routing
- **Axios**: HTTP client for API calls
- **CSS3**: Responsive styling

### Development Tools
- **VS Code**: Code editor
- **GitHub**: Version control and repository
- **Nodemon**: Auto-reload during development
- **npm**: Package manager

## 📁 Project Structure

```
FACULTY_RADAR/
├── backend/
│   ├── models/
│   │   ├── User.js          # User schema and authentication
│   │   └── Lead.js          # Lead schema
│   ├── controllers/
│   │   ├── authController.js    # Auth logic
│   │   └── leadController.js    # Lead CRUD and analytics
│   ├── routes/
│   │   ├── authRoutes.js    # Auth endpoints
│   │   └── leadRoutes.js    # Lead endpoints
│   ├── middleware/
│   │   └── auth.js          # JWT verification
│   ├── server.js            # Main server file
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.js         # Login component
│   │   │   ├── Register.js      # Registration component
│   │   │   ├── Dashboard.js     # Main dashboard
│   │   │   ├── Navigation.js    # Navigation bar
│   │   │   ├── ProtectedRoute.js  # Route protection
│   │   │   ├── Auth.css         # Auth styling
│   │   │   ├── Dashboard.css    # Dashboard styling
│   │   │   └── Navigation.css   # Navigation styling
│   │   ├── services/
│   │   │   ├── api.js           # API integration
│   │   │   └── authContext.js   # Auth state management
│   │   ├── App.js           # Main app component
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
└── README.md
```

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (running locally or Atlas connection string)
- VS Code

### 1. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file from example
copy .env.example .env

# Edit .env with your configuration
# Set MongoDB URI: mongodb://localhost:27017/faculty-radar-crm
# Set JWT_SECRET to a secure key

# Start development server (with auto-reload)
npm run dev

# Or start production server
npm start
```

Backend API runs on `http://localhost:5000`

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env file from example
copy .env.example .env

# Start development server
npm start
```

Frontend runs on `http://localhost:3000`

## 🔐 Authentication

### Creating Admin Account

1. **First Time Setup**: Create initial account via registration
   - Visit http://localhost:3000/register
   - Fill in name, email, and password
   - Click Register

2. **Admin Setup**: Manually update user role in MongoDB
   ```mongodb
   db.users.updateOne(
     { email: "your-email@example.com" },
     { $set: { role: "admin" } }
   )
   ```

### Login
- Default credentials can be set up during registration
- JWT token stored in localStorage
- Token automatically included in all API requests

## 📊 API Endpoints

### Authentication Endpoints
```
POST   /api/auth/register      - Create new user
POST   /api/auth/login         - User login
GET    /api/auth/me            - Get current user (protected)
GET    /api/auth/users         - Get all users (admin only)
```

### Lead Endpoints (All require authentication)
```
GET    /api/leads              - Get all leads with filters
GET    /api/leads/:id          - Get single lead
POST   /api/leads              - Create new lead
PUT    /api/leads/:id          - Update lead
PATCH  /api/leads/:id/status   - Update lead status
DELETE /api/leads/:id          - Delete lead
GET    /api/leads/analytics    - Get analytics data
```

### Query Parameters
```
Leads:
?status=new           - Filter by status
?source=website       - Filter by source
?search=john          - Search by name/email
?page=1               - Pagination page
?limit=10             - Items per page
```

## 🚀 Usage Examples

### Create a Lead
```bash
curl -X POST http://localhost:5000/api/leads \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "555-1234",
    "source": "website",
    "company": "Acme Inc",
    "notes": "Interested in enterprise plan"
  }'
```

### Update Lead Status
```bash
curl -X PATCH http://localhost:5000/api/leads/<leadId>/status \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"status": "contacted"}'
```

### Get Analytics
```bash
curl -X GET http://localhost:5000/api/leads/analytics \
  -H "Authorization: Bearer <token>"
```

## 🔄 Available Lead Statuses

1. **new** - Newly added lead, not yet contacted
2. **contacted** - Initial contact has been made
3. **qualified** - Lead meets criteria for potential sale
4. **converted** - Successfully converted to customer
5. **lost** - Lead decided not to proceed

## 📧 Lead Sources

- **website** - Lead from website form
- **linkedin** - Lead from LinkedIn
- **referral** - Lead from referral
- **event** - Lead from event/conference
- **other** - Other source

## 🐛 Common Issues & Solutions

### MongoDB Connection Error
**Problem**: Cannot connect to MongoDB
**Solution**:
- Ensure MongoDB is running
- Check MongoDB URI in .env
- For MongoDB Atlas: whitelist IP address

### CORS Error
**Problem**: Frontend cannot access backend
**Solution**:
- Ensure backend is running on port 5000
- Check proxy setting in frontend package.json
- Verify CORS is enabled in server.js

### Token Expiration
**Problem**: Getting 401 unauthorized after some time
**Solution**:
- Token expires every 7 days
- User needs to login again
- Implement token refresh in production

### MongoDB Port Already in Use
**Problem**: Cannot start MongoDB
**Solution**:
```bash
# On Windows
netstat -ano | findstr :27017
taskkill /PID <PID> /F

# On Mac/Linux
lsof -i :27017
kill -9 <PID>
```

## 🔒 Security Best Practices

1. **Environment Variables**:
   - Never commit .env file
   - Change JWT_SECRET in production
   - Use strong MongoDB password

2. **Authentication**:
   - Passwords are hashed with bcrypt
   - Tokens expire after 7 days
   - Only authenticated users can access APIs

3. **Database**:
   - Use MongoDB Atlas for production
   - Enable IP whitelisting
   - Regular backups

4. **Frontend**:
   - Validate inputs on client side
   - Clear sensitive data on logout
   - Use HTTPS in production

## 📈 Next Steps & Enhancements

### Short Term
- [ ] Add email notifications for lead updates
- [ ] Implement lead follow-up reminders
- [ ] Add activity/timeline view per lead
- [ ] Create email templates

### Medium Term
- [ ] Add team collaboration features
- [ ] Implement real-time updates with WebSockets
- [ ] Create custom dashboard widgets
- [ ] Add lead scoring system

### Long Term
- [ ] Integrate third-party CRMs (Salesforce, HubSpot)
- [ ] Add AI-powered lead scoring
- [ ] Create mobile app version
- [ ] Implement advanced reporting/exports

## 📝 Development Commands

### Backend Commands
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start

# Install new package
npm install <package-name>
```

### Frontend Commands
```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Install new package
npm install <package-name>
```

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/new-feature`
2. Commit changes: `git commit -am 'Add new feature'`
3. Push to branch: `git push origin feature/new-feature`
4. Open pull request

## 📄 License

This project is licensed under the ISC License.

## 👥 Support

For issues or questions:
1. Check existing GitHub issues
2. Create a new issue with detailed description
3. Include error messages and steps to reproduce

## 🎯 Key Achievements

✅ Full-stack CRUD operations for leads
✅ Secure authentication with JWT
✅ Responsive React dashboard
✅ Real-time filtering and search
✅ Analytics and conversion tracking
✅ MongoDB integration
✅ RESTful API design
✅ Admin role protection

---

**Last Updated**: March 17, 2026
**Version**: 1.0.0
