import { createHash } from 'crypto';

// Copy the hashPassword function from your useAuth.js
const simpleHash = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  const salted = hash + 'test-salt';
  let finalHash = 0;
  for (let i = 0; i < salted.length; i++) {
    finalHash = ((finalHash << 5) - finalHash) + salted.charCodeAt(i);
    finalHash = finalHash & finalHash;
  }
  return Math.abs(finalHash).toString(36) + str.length.toString(36);
};

const hashPassword = (password) => {
  let hash = simpleHash(password);
  for (let i = 0; i < 1000; i++) {
    hash = simpleHash(hash + i);
  }
  return hash;
};

console.log('Hash for "REMOVED":', hashPassword('REMOVED'));
