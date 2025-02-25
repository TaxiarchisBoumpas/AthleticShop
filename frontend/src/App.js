import Login from "./login";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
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



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/SignUp" element={<SignUp />}></Route>
        <Route path="/Login" element={<Login />}></Route>
        <Route path="/ClothingMen" element={<ClothingMen />}></Route>
        <Route path="/ShoesMen" element={<ShoesMen />}></Route>
        <Route path="/AccessoriesMen" element={<AccessoriesMen />}></Route>
        <Route path="/ShoesWomen" element={<ShoesWomen />}></Route>
        <Route path="/ClothingWomen" element={<ClothingWomen />}></Route>
        <Route path="/AccessoriesWomen" element={<AccessoriesWomen />}></Route>
        <Route path="/ClothingKids" element={<ClothingKids />}></Route>
        <Route path="/ShoesKids" element={<ShoesKids />}></Route>
        <Route path="/AccessoriesKids" element={<AccessoriesKids />}></Route>
        <Route path="/cart" element={<CartPage />} />
      </Routes>
    </Router>
  );
}

export default App;
