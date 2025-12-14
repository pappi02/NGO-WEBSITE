const crypto = require('crypto');

function generateCredentials() {
  const username = 'admin_' + crypto.randomBytes(4).toString('hex');
  const password = crypto.randomBytes(8).toString('hex') + '!@$Aa1';
  
  console.log('\n🔐 NEW CREDENTIALS GENERATED 🔐');
  console.log('===============================');
  console.log(`Username: ${username}`);
  console.log(`Password: ${password}`);
  console.log('===============================');
  console.log('\nTo use these credentials:');
  console.log('1. Clear localStorage in browser:');
  console.log('   localStorage.clear()');
  console.log('2. Refresh the page');
  console.log('3. Login with above credentials\n');
  
  return { username, password };
}

generateCredentials();
