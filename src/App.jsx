import { Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar.jsx";
import Hero from "./components/hero.jsx";
import Products from "./components/products.jsx";
import AddToCart from "./components/addToCart.jsx";

function Home() {
  return (
    <>
      <Hero />
      <Products />
    </>
  );
}

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/products" element={<Products />} />

        <Route path="/cart" element={<AddToCart />} />
      </Routes>
    </>
  );
}

export default App;
