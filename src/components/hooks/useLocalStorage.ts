import { useEffect, useState } from "react"

export type InitValueType = {
  content?: string;
  name?: string,
  email?: string
}

export const useLocalStorage = (key: string, initValue: InitValueType) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ?   JSON.parse(item) : initValue;
    } catch (error) {
      console.log(error);
      return initValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.log(error);
    }
  }, [key, storedValue]);

  return {storedValue, setStoredValue}
}