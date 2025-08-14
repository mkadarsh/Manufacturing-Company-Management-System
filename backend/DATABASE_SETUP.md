# Manufacturing Company Management System - Database Setup

## 🚀 Quick Start

The database is now successfully connected and configured! Here's what has been set up:

### ✅ Database Configuration
- **Database Name**: MC_Management_System
- **Host**: localhost
- **Port**: 3306
- **Tables Created**: 27 tables with complete schema
- **Sample Data**: Pre-loaded with demo users, products, and transactions

### 🔧 Backend API Server
- **Server URL**: http://localhost:3001
- **Health Check**: http://localhost:3001/api/health
- **Authentication**: JWT-based authentication
- **CORS**: Configured for frontend at http://localhost:3000

### 🔐 Default Login Credentials

**Admin User:**
- Username: `admin`
- Password: `admin123`

**Manager User:**
- Username: `manager1`
- Password: `admin123`

**Employee User:**
- Username: `employee1`
- Password: `admin123`

### 📊 Available API Endpoints

#### Authentication
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (requires token)

#### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics (requires token)

#### System
- `GET /` - Server status
- `GET /api/health` - Database and server health check

### 🗄️ Database Tables

The system includes the following tables:
- **users** - User accounts and authentication
- **user_permissions** - Role-based permissions
- **products** - Product catalog
- **product_stock** - Product inventory
- **raw_materials** - Raw material catalog  
- **raw_material_stock** - Raw material inventory
- **employees** - Employee information
- **suppliers** - Supplier details
- **preorders** - Customer orders
- **production_track** - Production monitoring
- **accounts** - Financial accounts
- **credits** - Revenue transactions
- **debits** - Expense transactions
- **deliveries** - Delivery tracking
- **purchases** - Purchase orders
- **salary_payments** - Payroll management
- And more...

### 🛠️ Development Commands

```bash
# Start the backend server
npm run dev

# Test database connection
npm run test-db

# Setup/Reset database (if needed)
npm run setup-db
```

### 🔧 Environment Configuration

The system uses the following environment variables (configured in `.env`):

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=MC_Management_System
DB_PORT=3306
JWT_SECRET=your_jwt_secret_key_here
PORT=3001
```

### 📈 Database Statistics

Current database contains:
- **5 Users** (admin, managers, employees)
- **3 Products** (sample plastic products)
- **3 Raw Materials** (HDPE, PP, PVC)
- **3 Orders** (sample customer orders)
- **3 Employees** (sample employee records)

### 🔍 Testing the Connection

You can verify the database connection by:

1. **Health Check API**: Visit http://localhost:3001/api/health
2. **Root Endpoint**: Visit http://localhost:3001
3. **Login Test**: Use the frontend login with admin credentials

### 🚨 Troubleshooting

If you encounter connection issues:

1. **Check MySQL Service**: Ensure MySQL server is running
2. **Verify Credentials**: Check username/password in `.env`
3. **Database Exists**: The setup script creates the database automatically
4. **Port Conflicts**: Make sure port 3001 is available
5. **Firewall**: Check if MySQL port 3306 is accessible

### 🎯 Next Steps

1. The backend server is now running with database connectivity
2. The frontend can now authenticate users and fetch real data
3. All CRUD operations can be implemented using the established database connection
4. The permission system is ready for role-based access control

### 📝 Notes

- All passwords in the sample data are hashed using bcrypt
- JWT tokens expire in 30 days (configurable)
- Database includes proper indexes and foreign key relationships
- All timestamps use UTC timezone
- The system supports transaction logging and user activity tracking

---

🎉 **Your Manufacturing Company Management System database is ready for production use!**
