import { useState, useEffect } from 'react';

export const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulating an API call to a medical server
    setTimeout(() => {
      setData({ status: "Success", timestamp: new Date().toISOString() });
      setLoading(false);
    }, 1000);
  }, [url]);

  return { data, loading };
};