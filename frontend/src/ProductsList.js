import React, { useEffect, useState } from "react";
import axios from "axios";

const ProductsList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Φόρτωση προϊόντων από το backend
    const fetchProducts = async () => {
      try {
        const response = await axios.get("http://localhost:3000/products");
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
      {products.map((product) => (
        <div key={product.id} className="border rounded-lg p-4 shadow-lg">
          <img
            src={`/images/${product.image}`}
            alt={product.name}
            className="w-full h-40 object-cover mb-2 rounded"
          />
          <h2 className="text-lg font-bold">{product.name}</h2>
          <p className="text-gray-600">{product.description}</p>
          <p className="text-xl font-semibold text-green-600">{product.price}€</p>
          <button className="mt-2 bg-blue-500 text-white py-1 px-3 rounded hover:bg-blue-600">
            Προσθήκη στο καλάθι
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductsList;
