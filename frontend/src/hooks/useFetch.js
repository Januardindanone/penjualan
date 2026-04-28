import { useState, useEffect } from "preact/hooks";

export function useFetch(fn) {
  const [data, setData] = useState([]);

  useEffect(() => {
    fn().then(setData);
  }, []);

  return data;
}
