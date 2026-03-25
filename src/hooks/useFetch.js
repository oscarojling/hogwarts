import { useState, useEffect } from "react";

const useFetch = (endpoint = " ") => {
  const [data, setData] = useState(null)
  const API_ENDPOINT = `${import.meta.env.VITE_API_ENDPOINT}${endpoint}`

   const getData = async () => {
    try {
      const response = await fetch(API_ENDPOINT);
      const bookData = await response.json();
      setData(bookData.data);
      console.log(bookData.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getData();
  }, [endpoint]);

  return data
}

export default useFetch