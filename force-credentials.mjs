import { readFileSync, writeFileSync } from 'fs';

// Read the useAuth.js file
let content = readFileSync('src/hooks/useAuth.js', 'utf8');

// Find and replace the getDefaultAdmin function
const newFunction = `const getDefaultAdmin = () => {
  const username = 'admin';
  const password = 'REMOVED';
  
  console.log('🔐 USE THESE CREDENTIALS TO LOGIN:');
  console.log('Username:', username);
  console.log('Password:', password);
  console.log('----------------------------------');
  
  const hashedPassword = hashPassword(password);
  
  return {
    username: username,
    passwordHash: hashedPassword,
    role: 'super_admin',
    createdAt: new Date().toISOString(),
    lastPasswordChange: new Date().toISOString(),
    requiresPasswordChange: true,
    isDefault: true
  };
};`;

// Find the old function (simplified regex for ES modules)
const functionMatch = content.match(/const getDefaultAdmin = \(\) => \{[\s\S]*?\};/);
if (functionMatch) {
  content = content.replace(functionMatch[0], newFunction);
  writeFileSync('src/hooks/useAuth.js', content);
  console.log('✅ Forced simple credentials:');
  console.log('   Username: admin');
  console.log('   Password: REMOVED');
} else {
  console.log('❌ Could not find getDefaultAdmin function');
  console.log('Looking for pattern: const getDefaultAdmin = () => { ... }');
}
