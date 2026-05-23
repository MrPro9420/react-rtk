import { BrowserRouter, Routes, Route } from "react-router";
import "./App.css";
import Header from "./components/header";
import Product from "./components/product";

import CartList from "./cart";
// import ProductDetails from "./components/productDetails";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Product />}></Route>
        <Route path="/cart" element={<CartList />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
