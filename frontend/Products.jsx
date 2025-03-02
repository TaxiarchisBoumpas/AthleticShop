// src/Products.jsx
import React, { useEffect, useState } from "react";
import { fetchProducts } from "./api";

const Products = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const getProducts = async () => {
      const data = await fetchProducts();
      setProducts(data);
    };
    getProducts();
  }, []);

  return (
    <div className="grid grid-cols-3 gap-4 p-4">
      {products.map((product) => (
        <div key={product.id} className="border rounded-lg p-4 shadow-md">
          <img
            src={`http://localhost:3000/images/${product.image}`} // Άλλαξε το path αν χρειάζεται
            alt={product.name}
            className="w-full h-40 object-cover mb-2"
          />
          <h2 className="text-lg font-semibold">{product.name}</h2>
          <p className="text-gray-600">{product.description}</p>
          <p className="text-xl font-bold text-green-600">{product.price}€</p>
          <button className="mt-2 bg-blue-500 text-white py-1 px-3 rounded">
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default Products;
