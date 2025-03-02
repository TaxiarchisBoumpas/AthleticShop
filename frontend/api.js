// src/api.js
const API_URL = "http://localhost:3000"; // Άλλαξέ το αν έχεις άλλο port

export const fetchProducts = async () => {
  try {
    const response = await fetch(`${API_URL}/products`);
    if (!response.ok) throw new Error("Failed to fetch products");
    return await response.json();
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};
