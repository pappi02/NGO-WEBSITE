const encoder = new TextEncoder();

function bufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToBuffer(base64) {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

export async function hashPassword(password, saltBase64) {
  const salt = saltBase64 ? base64ToBuffer(saltBase64) : crypto.getRandomValues(new Uint8Array(16)).buffer;
  const data = encoder.encode(password);
  const salted = new Uint8Array(salt.byteLength + data.byteLength);
  salted.set(new Uint8Array(salt), 0);
  salted.set(new Uint8Array(data), salt.byteLength);
  const hashBuffer = await crypto.subtle.digest('SHA-256', salted);
  return {
    hash: bufferToBase64(hashBuffer),
    salt: bufferToBase64(salt)
  };
}

export async function verifyPassword(password, storedHash, storedSalt) {
  const { hash } = await hashPassword(password, storedSalt);
  return hash === storedHash;
}
