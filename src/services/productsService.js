export const getProducts = async () => {
    const cacheKey = "productsCache";
  
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      return JSON.parse(cached); 
    }
  
    const res = await fetch("https://fakestoreapi.com/products");
    const data = await res.json();
  
    localStorage.setItem(cacheKey, JSON.stringify(data));
  
    return data;
  };
  