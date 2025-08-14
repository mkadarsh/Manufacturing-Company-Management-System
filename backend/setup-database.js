const { testConnection, executeQuery, closeConnection } = require('./config/database');
const fs = require('fs');
const path = require('path');

const setupDatabase = async () => {
  console.log('🔧 Starting database setup...');
  
  try {
    // Test connection first
    const isConnected = await testConnection();
    
    if (!isConnected) {
      console.log('❌ Cannot connect to database. Please check your MySQL server and credentials.');
      return;
    }
    
    // Read the SQL setup file
    const sqlFilePath = path.join(__dirname, '../database/quick_setup.sql');
    
    if (!fs.existsSync(sqlFilePath)) {
      console.log('❌ SQL setup file not found:', sqlFilePath);
      return;
    }
    
    const sqlContent = fs.readFileSync(sqlFilePath, 'utf8');
    console.log('📄 Read SQL setup file successfully');
    
    // Split SQL content into individual statements
    const statements = sqlContent
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0 && !stmt.startsWith('--') && !stmt.startsWith('/*'));
    
    console.log(`📝 Found ${statements.length} SQL statements to execute`);
    
    // Execute each statement
    let successCount = 0;
    let errorCount = 0;
    
    for (let i = 0; i < statements.length; i++) {
      const statement = statements[i];
      
      if (statement.toLowerCase().includes('delimiter') || 
          statement.startsWith('/*!') || 
          statement.trim() === '') {
        continue;
      }
      
      try {
        await executeQuery(statement);
        successCount++;
        
        // Show progress for important statements
        if (statement.toLowerCase().includes('create table')) {
          const tableName = statement.match(/create table `?(\w+)`?/i);
          if (tableName) {
            console.log(`✅ Created table: ${tableName[1]}`);
          }
        }
        
      } catch (error) {
        errorCount++;
        console.error(`❌ Error executing statement ${i + 1}:`, error.message);
        
        // Show the problematic statement (first 100 chars)
        console.log(`Statement: ${statement.substring(0, 100)}...`);
      }
    }
    
    console.log('\n📊 Database setup completed!');
    console.log(`✅ Successful operations: ${successCount}`);
    console.log(`❌ Failed operations: ${errorCount}`);
    
    if (errorCount === 0) {
      console.log('🎉 Database setup completed successfully!');
      console.log('🔐 Default admin credentials:');
      console.log('   Username: admin');
      console.log('   Password: admin123');
    } else {
      console.log('⚠️  Database setup completed with some errors. Please check the logs above.');
    }
    
  } catch (error) {
    console.error('💥 Fatal error during database setup:', error.message);
  } finally {
    await closeConnection();
  }
};

// Run setup if this file is executed directly
if (require.main === module) {
  setupDatabase();
}

module.exports = { setupDatabase };
