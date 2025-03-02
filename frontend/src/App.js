import Login from "./login";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import SignUp from "./SignUp";
import Home from "./Home";
import ClothingMen from "./ClothingMen";
import ShoesMen from "./ShoesMen";
import AccessoriesMen from "./AccessoriesMen";
import ClothingWomen from "./ClothingWomen";
import ShoesWomen from "./ShoesWomen";
import AccessoriesWomen from "./AccessoriesWomen";
import ClothingKids from "./ClothingKids";
import ShoesKids from "./ShoesKids";
import AccessoriesKids from "./AccessoriesKids";
import CartPage from "./CartPage";
import { useEffect, useState } from "react";

function MainRoutes({ isAuthenticated }) {
  return (
    <Routes>
      
      <Route path="/" element={isAuthenticated ? <Home /> : <Login />} />



      <Route path="/SignUp" element={<SignUp />} />
      <Route path="/Login" element={isAuthenticated ? <Navigate to="/" /> : <Login />} />

      <Route path="/ClothingMen" element={<ClothingMen />} />
      <Route path="/ShoesMen" element={<ShoesMen />} />
      <Route path="/AccessoriesMen" element={<AccessoriesMen />} />
      <Route path="/ShoesWomen" element={<ShoesWomen />} />
      <Route path="/ClothingWomen" element={<ClothingWomen />} />
      <Route path="/AccessoriesWomen" element={<AccessoriesWomen />} />
      <Route path="/ClothingKids" element={<ClothingKids />} />
      <Route path="/ShoesKids" element={<ShoesKids />} />
      <Route path="/AccessoriesKids" element={<AccessoriesKids />} />
      <Route path="/cart" element={<CartPage />} />
    </Routes>
  );
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    console.log("🔍 Token:", token);
    if (token) {
      console.log("🟢 Token found, user is authenticated");
      setIsAuthenticated(true);
      console.log("✅ isAuthenticated:", true);
    } else {
      console.log("❌ No token found, user is not authenticated");
      setIsAuthenticated(false);
      console.log("✅ isAuthenticated:", false);
    }
  }, []);
  
  
  

  return (
    <Router>
      <MainRoutes isAuthenticated={isAuthenticated} />
    </Router>
  );
}

export default App;
