import Login from "./login";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SignUp from "./SignUp";
import Home from "./Home";
import Clothing_men from "./Clothing_men";
import Shoes_men from "./Shoes_men";
import Accessories_men from "./Accessories_men";
import Clothing_women from "./Clothing_women";
import Shoes_women from "./Shoes_women";
import Accessories_women from "./Accessories_men";
import Clothing_kids from "./Clothing_kids";
import Shoes_kids from "./Shoes_kids";
import Accessories_kids from "./Accessories_kids";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />}></Route>
        <Route path="/SignUp" element={<SignUp />}></Route>
        <Route path="/Home" element={<Home />}></Route>
        <Route path="/Clothing_men" element={<Clothing_men />}></Route>
        <Route path="/Shoes_men" element={<Shoes_men />}></Route>
        <Route path="/Accessories_men" element={<Accessories_men />}></Route>
        <Route path="/Shoes_women" element={<Shoes_women />}></Route>
        <Route path="/Clothing_women" element={<Clothing_women />}></Route>
        <Route path="/Accessories_women" element={<Accessories_women />}></Route>
        <Route path="/Clothing_kids" element={<Clothing_kids />}></Route>
        <Route path="/Shoes_kids" element={<Shoes_kids />}></Route>
        <Route path="/Accessories_kids" element={<Accessories_kids />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
