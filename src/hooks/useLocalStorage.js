import { useState, useEffect } from "react";

export function useLocalStorage(key, initialValue) {
  // Read value from localStorage on initialization
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error("LocalStorage read error: ", error);
      return initialValue;
    }
  });

  // Update localStorage whenever value or key changes
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("LocalStorage write error: ", error);
    }
  }, [key, value]);

  return [value, setValue];
}
