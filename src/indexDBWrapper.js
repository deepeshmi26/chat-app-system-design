import { usersData, messagesData, chatsData } from "./db/seedData";

let db;
const DB_NAME = "chatDB";
const DB_VERSION = 2; // bump to ensure index creation

const openDB = () => {
  if (db) return Promise.resolve(db);
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = (event) => {
      reject(event.target.error);
    };

    request.onupgradeneeded = (event) => {
      db = event.target.result;

      const upgradeTx = event.target.transaction;

      // Ensure object stores exist
      const chatsStore = db.objectStoreNames.contains("chats")
        ? upgradeTx.objectStore("chats")
        : db.createObjectStore("chats", { keyPath: "id" });

      const messagesStore = db.objectStoreNames.contains("messages")
        ? upgradeTx.objectStore("messages")
        : db.createObjectStore("messages", { keyPath: "id" });

      const usersStore = db.objectStoreNames.contains("users")
        ? upgradeTx.objectStore("users")
        : db.createObjectStore("users", { keyPath: "id" });

      // Create indexes (idempotent)
      if (!messagesStore.indexNames.contains("by_chatId")) {
        messagesStore.createIndex("by_chatId", "chatId", { unique: false });
      }
      if (!messagesStore.indexNames.contains("by_timestamp")) {
        messagesStore.createIndex("by_timestamp", "timestamp", {
          unique: false,
        });
      }
    };

    request.onsuccess = (event) => {
      db = event.target.result;

      // Ensure required stores exist; if missing, auto-upgrade to create them
      const requiredStores = ["chats", "messages", "users"];
      const missing = requiredStores.filter(
        (name) => !db.objectStoreNames.contains(name)
      );

      if (missing.length > 0) {
        const nextVersion = db.version + 1;
        db.close();
        const upgradeReq = indexedDB.open(DB_NAME, nextVersion);

        upgradeReq.onupgradeneeded = (ev) => {
          const upgradeDb = ev.target.result;
          if (!upgradeDb.objectStoreNames.contains("chats")) {
            upgradeDb.createObjectStore("chats", { keyPath: "id" });
          }
          if (!upgradeDb.objectStoreNames.contains("messages")) {
            upgradeDb.createObjectStore("messages", { keyPath: "id" });
          }
          if (!upgradeDb.objectStoreNames.contains("users")) {
            upgradeDb.createObjectStore("users", { keyPath: "id" });
          }
        };

        upgradeReq.onsuccess = (ev2) => {
          db = ev2.target.result;
          resolve(db);
        };
        upgradeReq.onerror = (ev2) => reject(ev2.target.error);
        return;
      }

      resolve(db);
    };
  });
};

export const get = async (storeName, key) => {
  const db = await openDB();
  const tx = db.transaction(storeName, "readonly");
  const store = tx.objectStore(storeName);
  const request = store.get(key);
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

export const set = async (storeName, key, value) => {
  const db = await openDB();
  const tx = db.transaction(storeName, "readwrite");
  const store = tx.objectStore(storeName);
  const request = store.put(value);
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

export const getMany = async (storeName, keys) => {
  const db = await openDB();
  const tx = db.transaction(storeName, "readonly");
  const store = tx.objectStore(storeName);
  return Promise.all(
    keys.map((key) => {
      const request = store.get(key);
      return new Promise((resolve, reject) => {
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
    })
  );
};

export const getAll = async (storeName) => {
  const db = await openDB();
  const tx = db.transaction(storeName, "readonly");
  const store = tx.objectStore(storeName);
  const request = store.getAll();
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

export const getByIds = async (storeName, ids) => {
  const db = await openDB();
  const tx = db.transaction(storeName, "readonly");
  const store = tx.objectStore(storeName);
  const request = store.getAll(ids.map(String));
  return await new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};
export default openDB;

export const seedData = async () => {
  const db = await openDB();

  // Helper to seed a store only if it's empty
  const seedStoreIfEmpty = (storeName, data) =>
    new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, "readwrite");
      const store = tx.objectStore(storeName);
      const countReq = store.count();

      countReq.onsuccess = () => {
        if (countReq.result > 0) {
          resolve();
          return;
        }
        data.forEach((item) => store.add(item));
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      };
      countReq.onerror = () => reject(countReq.error);
    });

  await seedStoreIfEmpty("users", usersData);
  await seedStoreIfEmpty("chats", chatsData);
  await seedStoreIfEmpty("messages", messagesData);
};
