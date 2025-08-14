const express = require("express");
const app = express();
const cors = require("cors");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require("dotenv").config();

// Import database configuration
const { 
  testConnection, 
  executeQuery, 
  getDatabaseStats, 
  backupDatabaseStructure,
  dbConfig 
} = require('./config/database');

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Initialize database connection
const initializeDatabase = async () => {
  console.log('🚀 Initializing Manufacturing Company Management System Backend...');
  console.log(`📱 Environment: ${process.env.NODE_ENV || 'development'}`);
  
  const isConnected = await testConnection();
  if (isConnected) {
    console.log('✅ Database initialization successful');
    
    // Show database statistics
    const stats = await getDatabaseStats();
    if (stats.success) {
      console.log('📊 Database Statistics:');
      Object.entries(stats.data).forEach(([key, value]) => {
        console.log(`   ${key}: ${value}`);
      });
    }
    
    // Show database structure
    await backupDatabaseStructure();
  } else {
    console.log('❌ Database initialization failed');
    console.log('💡 Please check your database configuration in .env file');
  }
};

// Health check endpoint
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Manufacturing Company Management System API is running",
    version: process.env.APP_VERSION || "1.0.0",
    timestamp: new Date().toISOString(),
    database: {
      host: dbConfig.host,
      database: dbConfig.database,
      port: dbConfig.port
    }
  });
});

// Database health check
app.get("/api/health", async (req, res) => {
  try {
    const isConnected = await testConnection();
    const stats = await getDatabaseStats();
    
    res.json({
      success: true,
      database: {
        connected: isConnected,
        config: {
          host: dbConfig.host,
          database: dbConfig.database,
          port: dbConfig.port
        },
        statistics: stats.success ? stats.data : null
      },
      server: {
        uptime: process.uptime(),
        memory: process.memoryUsage(),
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Health check failed",
      error: error.message
    });
  }
});

// User authentication endpoints
app.post("/api/auth/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: "Username and password are required"
      });
    }
    
    // Get user from database
    const userQuery = 'SELECT * FROM users WHERE username = ? AND status = "active"';
    const userResult = await executeQuery(userQuery, [username]);
    
    if (!userResult.success || userResult.data.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid username or password"
      });
    }
    
    const user = userResult.data[0];
    
    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid username or password"
      });
    }
    
    // Update last login
    await executeQuery('UPDATE users SET last_login = NOW() WHERE id = ?', [user.id]);
    
    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: user.id, 
        username: user.username, 
        role: user.role 
      },
      process.env.JWT_SECRET || 'fallback_secret',
      { expiresIn: process.env.JWT_EXPIRE || '30d' }
    );
    
    // Remove password from response
    const { password: _, ...userResponse } = user;
    
    res.json({
      success: true,
      message: "Login successful",
      user: userResponse,
      token
    });
    
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: "Internal server error during login"
    });
  }
});

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Access token required"
    });
  }
  
  jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret', (err, user) => {
    if (err) {
      return res.status(403).json({
        success: false,
        message: "Invalid or expired token"
      });
    }
    req.user = user;
    next();
  });
};

// Protected route to get user profile
app.get("/api/auth/profile", authenticateToken, async (req, res) => {
  try {
    const userQuery = 'SELECT id, username, role, full_name, email, phone, department, last_login, created_at FROM users WHERE id = ?';
    const userResult = await executeQuery(userQuery, [req.user.userId]);
    
    if (!userResult.success || userResult.data.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }
    
    res.json({
      success: true,
      user: userResult.data[0]
    });
    
  } catch (error) {
    console.error('Profile fetch error:', error);
    res.status(500).json({
      success: false,
      message: "Error fetching user profile"
    });
  }
});

// Get dashboard statistics
app.get("/api/dashboard/stats", authenticateToken, async (req, res) => {
  try {
    const stats = await getDatabaseStats();
    
    // Additional dashboard specific queries
    const additionalQueries = [
      'SELECT COUNT(*) as pending_orders FROM preorders WHERE order_date >= CURDATE() - INTERVAL 7 DAY',
      'SELECT COUNT(*) as completed_production FROM production_track WHERE status = "Completed" AND production_date >= CURDATE() - INTERVAL 7 DAY',
      'SELECT SUM(totalamount) as weekly_revenue FROM credits WHERE date >= CURDATE() - INTERVAL 7 DAY',
      'SELECT COUNT(*) as active_users FROM users WHERE status = "active"'
    ];
    
    const dashboardStats = {};
    for (const query of additionalQueries) {
      const result = await executeQuery(query);
      if (result.success && result.data.length > 0) {
        const key = Object.keys(result.data[0])[0];
        dashboardStats[key] = result.data[0][key] || 0;
      }
    }
    
    res.json({
      success: true,
      data: {
        ...stats.data,
        ...dashboardStats
      }
    });
    
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({
      success: false,
      message: "Error fetching dashboard statistics"
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    success: false,
    message: "Internal server error",
    error: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found",
    path: req.path,
    method: req.method
  });
});

const PORT = process.env.PORT || 3001;

// Start server and initialize database
app.listen(PORT, async () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌐 API Base URL: http://localhost:${PORT}`);
  console.log(`📚 Health Check: http://localhost:${PORT}/api/health`);
  
  // Initialize database connection
  await initializeDatabase();
  
  console.log('✅ Manufacturing Company Management System Backend is ready!');
});
