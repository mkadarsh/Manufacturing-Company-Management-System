const mysql = require('mysql2/promise');
require('dotenv').config();

// Database configuration
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'root',
  database: process.env.DB_NAME || 'MC_Management_System',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  acquireTimeout: 60000,
  timeout: 60000,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
  charset: 'utf8mb4'
};

// Create connection pool
const pool = mysql.createPool(dbConfig);

// Test database connection
const testConnection = async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Database connected successfully!');
    console.log(`📊 Connected to database: ${dbConfig.database}`);
    console.log(`🌐 Host: ${dbConfig.host}:${dbConfig.port}`);
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    console.error('💡 Make sure MySQL server is running and credentials are correct');
    return false;
  }
};

// Execute query with error handling
const executeQuery = async (query, params = []) => {
  try {
    const [rows] = await pool.execute(query, params);
    return { success: true, data: rows };
  } catch (error) {
    console.error('Query execution error:', error.message);
    return { success: false, error: error.message };
  }
};

// Get database statistics
const getDatabaseStats = async () => {
  try {
    const queries = [
      'SELECT COUNT(*) as total_users FROM users',
      'SELECT COUNT(*) as total_products FROM products',
      'SELECT COUNT(*) as total_raw_materials FROM raw_materials',
      'SELECT COUNT(*) as total_orders FROM preorders',
      'SELECT COUNT(*) as total_employees FROM employees'
    ];

    const results = {};
    for (const query of queries) {
      const [rows] = await pool.execute(query);
      const key = Object.keys(rows[0])[0];
      results[key] = rows[0][key];
    }

    return { success: true, data: results };
  } catch (error) {
    console.error('Error fetching database stats:', error.message);
    return { success: false, error: error.message };
  }
};

// Backup database structure
const backupDatabaseStructure = async () => {
  try {
    const [tables] = await pool.execute('SHOW TABLES');
    const tableNames = tables.map(table => Object.values(table)[0]);
    
    console.log(`📋 Database contains ${tableNames.length} tables:`);
    tableNames.forEach(table => console.log(`   - ${table}`));
    
    return { success: true, data: tableNames };
  } catch (error) {
    console.error('Error checking database structure:', error.message);
    return { success: false, error: error.message };
  }
};

// Close database connection
const closeConnection = async () => {
  try {
    await pool.end();
    console.log('🔒 Database connection closed');
  } catch (error) {
    console.error('Error closing database connection:', error.message);
  }
};

module.exports = {
  pool,
  testConnection,
  executeQuery,
  getDatabaseStats,
  backupDatabaseStructure,
  closeConnection,
  dbConfig
};
