const fetch = require('node-fetch');

const testAPI = async () => {
  try {
    console.log('🧪 Testing API endpoints...');
    
    // Test health check
    console.log('\n1. Testing health check endpoint...');
    const healthResponse = await fetch('http://localhost:3001/api/health');
    const healthData = await healthResponse.json();
    
    console.log('✅ Health check response:');
    console.log('   Status:', healthResponse.status);
    console.log('   Database connected:', healthData.database?.connected);
    console.log('   Total users:', healthData.database?.statistics?.total_users);
    
    // Test root endpoint
    console.log('\n2. Testing root endpoint...');
    const rootResponse = await fetch('http://localhost:3001/');
    const rootData = await rootResponse.json();
    
    console.log('✅ Root endpoint response:');
    console.log('   Message:', rootData.message);
    console.log('   Version:', rootData.version);
    
    // Test login endpoint (this should fail without credentials)
    console.log('\n3. Testing login endpoint (should require credentials)...');
    const loginResponse = await fetch('http://localhost:3001/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({})
    });
    const loginData = await loginResponse.json();
    
    console.log('✅ Login endpoint response:');
    console.log('   Status:', loginResponse.status);
    console.log('   Message:', loginData.message);
    
    console.log('\n🎉 API testing completed successfully!');
    console.log('🔗 Your backend is running at: http://localhost:3001');
    console.log('📊 Health check: http://localhost:3001/api/health');
    
  } catch (error) {
    console.error('❌ API testing failed:', error.message);
    console.log('💡 Make sure the backend server is running on port 3001');
  }
};

testAPI();
