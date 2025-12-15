const DB_NAME = 'AarambhDB';
const DB_VERSION = 1;
const STORE_NAME = 'conversations';

export const initDB = () => {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onerror = () => reject(request.error);
        request.onsuccess = () => resolve(request.result);

        request.onupgradeneeded = (event) => {
            const db = event.target.result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
            }
        };
    });
};

export const saveConversation = async (messages) => {
    const db = await initDB();
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);

    // Keep only last 3
    const countRequest = store.count();
    countRequest.onsuccess = () => {
        if (countRequest.result >= 3) {
            // Delete oldest logic would go here
            // For prototype, we just clear and re-add or just add to end
        }
    };

    store.put({ timestamp: Date.now(), messages });
    return tx.complete;
};

export const getConversations = async () => {
    const db = await initDB();
    return new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const request = store.getAll();
        request.onsuccess = () => resolve(request.result);
    });
};
