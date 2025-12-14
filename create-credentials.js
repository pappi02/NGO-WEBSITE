
const crypto = require('crypto');

function generateSecureCredentials() {
  const username = 'admin_' + crypto.randomBytes(4).toString('hex');
  const password = crypto.randomBytes(16).toString('hex') + '!@#$Aa1';
  
  console.log('\n🚨 PRODUCTION CREDENTIALS GENERATED 🚨');
  console.log('====================================');
  console.log(`Username: ${username}`);
  console.log(`Password: ${password}`);
  console.log('====================================');
  console.log('\n⚠️  IMPORTANT SECURITY STEPS:');
  console.log('1. Save these credentials securely');
  console.log('2. Add to .env file:');
  console.log(`   REACT_APP_ADMIN_USER=${username}`);
  console.log(`   REACT_APP_ADMIN_PASS=${password}`);
  console.log('3. Add to Vercel environment variables');
  console.log('4. Login and CHANGE password immediately');
  console.log('5. Delete this log after saving\n');
  
  return { username, password };
}

generateSecureCredentials();