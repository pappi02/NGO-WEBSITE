import { openDB } from 'idb';

const DB_NAME = 'ngo-admin-db';
const DB_VERSION = 1;
const ADMINS_STORE = 'admins';
const LOGS_STORE = 'logs';

async function getDb() {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(ADMINS_STORE)) {
        const adminStore = db.createObjectStore(ADMINS_STORE, { keyPath: 'username' });
        adminStore.createIndex('createdAt', 'createdAt');
      }
      if (!db.objectStoreNames.contains(LOGS_STORE)) {
        const logStore = db.createObjectStore(LOGS_STORE, { keyPath: 'id', autoIncrement: true });
        logStore.createIndex('timestamp', 'timestamp');
      }
    }
  });
}

export async function ensureDbInitialized() {
  await getDb();
}

export async function getAllAdmins() {
  const db = await getDb();
  return db.getAll(ADMINS_STORE);
}

export async function getAdminByUsername(username) {
  const db = await getDb();
  return db.get(ADMINS_STORE, username);
}

export async function saveAdmin(adminRecord) {
  const db = await getDb();
  await db.put(ADMINS_STORE, adminRecord);
}

export async function deleteAdminByUsername(username) {
  const db = await getDb();
  await db.delete(ADMINS_STORE, username);
}

export async function addLog(entry) {
  const db = await getDb();
  const payload = {
    ...entry,
    timestamp: entry.timestamp || new Date().toISOString()
  };
  await db.add(LOGS_STORE, payload);
}

export async function getLogs(limit = 100) {
  const db = await getDb();
  const logs = await db.getAllFromIndex(LOGS_STORE, 'timestamp');
  return logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)).slice(0, limit);
}
