import { useEffect, useState } from "react";
import { getProducts } from "../services/productsService";

const StoreItems = () => {
  const [product, setProduct] = useState([]);

  useEffect(() => {
    getProducts().then((products) => {
        setProduct(products);
    });
  }, []);

  console.log(product);

  return null;
};

export default StoreItems;
