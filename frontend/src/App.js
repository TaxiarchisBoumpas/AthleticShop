import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './CartContext';  // ➡️ Παροχή context για το καλάθι
import Login from './login';
import SignUp from './SignUp';
import Home from './Home';
import ClothingMen from './ClothingMen';
import ShoesMen from './ShoesMen';
import AccessoriesMen from './AccessoriesMen';
import ClothingWomen from './ClothingWomen';
import ShoesWomen from './ShoesWomen';
import AccessoriesWomen from './AccessoriesWomen';
import ClothingKids from './ClothingKids';
import ShoesKids from './ShoesKids';
import AccessoriesKids from './AccessoriesKids';
import CartPage from './CartPage';
import CheckoutPage from './CheckoutPage';

function MainRoutes({ isAuthenticated }) {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/SignUp" element={<SignUp />} />
      <Route path="/Login" element={isAuthenticated ? <Navigate to="/" /> : <Login />} />

      {/* Κατηγορίες προϊόντων */}
      <Route path="/ClothingMen" element={<ClothingMen />} />
      <Route path="/ShoesMen" element={<ShoesMen />} />
      <Route path="/AccessoriesMen" element={<AccessoriesMen />} />
      <Route path="/ClothingWomen" element={<ClothingWomen />} />
      <Route path="/ShoesWomen" element={<ShoesWomen />} />
      <Route path="/AccessoriesWomen" element={<AccessoriesWomen />} />
      <Route path="/ClothingKids" element={<ClothingKids />} />
      <Route path="/ShoesKids" element={<ShoesKids />} />
      <Route path="/AccessoriesKids" element={<AccessoriesKids />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />

    </Routes>
  );
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkToken = () => {
      const token = localStorage.getItem('token');
      if (token) {
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
      }
    };

    // Αρχικός έλεγχος για το token
    checkToken();

    // Επανέλεγχος κάθε 5 δευτερόλεπτα για να δούμε αν έχει γίνει αλλαγή
    const intervalId = setInterval(() => {
      checkToken();
    }, 5000); // Κάθε 5 δευτερόλεπτα

    // Καθαρισμός του interval όταν το component απομακρύνεται
    return () => clearInterval(intervalId);
  }, []);

  return (
    <CartProvider> {/* ➡️ Τύλιγμα με CartProvider για το καλάθι */}
      <Router>
        <MainRoutes isAuthenticated={isAuthenticated} />
      </Router>
    </CartProvider>
  );
}

export default App;
