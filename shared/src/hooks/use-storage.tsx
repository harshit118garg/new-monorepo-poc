import { useEffect, useState } from "react";

// Define the allowed storage types
type StorageType = "local" | "session";

export function useStorage<T>(
  key: string, 
  initialValue: T | (() => T), 
  storageType: StorageType = "local" // Default to local
) {
  // Select the storage object dynamically
  const storage = storageType === "session" ? window.sessionStorage : window.localStorage;

  const [value, setValue] = useState<T>(() => {
    try {
      const jsonValue = storage.getItem(key);
      if (jsonValue !== null) return JSON.parse(jsonValue);
    } catch (error) {
      console.error(`Error parsing ${storageType} storage key "${key}":`, error);
    }

    // Fallback to initialValue
    return typeof initialValue === "function"
      ? (initialValue as () => T)()
      : initialValue;
  });

  useEffect(() => {
    // If value is undefined, clean up the storage key
    if (value === undefined) {
      storage.removeItem(key);
    } else {
      storage.setItem(key, JSON.stringify(value));
    }
  }, [key, value, storage]);

  return [value, setValue] as [T, typeof setValue];
}