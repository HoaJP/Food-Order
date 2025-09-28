import React from "react";
import { Route, Routes } from "react-router-dom";
import Menu from "./pages/Menu";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import MyOrders from "./pages/MyOrders";
import AddressForm from "./pages/AddressForm";
import Footer from "./components/Footer";
import Header from "./components/Header";

const App = () => {
  return (
    <main className="overflow-x-hidden text-textColor">
      <Header/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/my-orders" element={<MyOrders />} />
        <Route path="/address-form" element={<AddressForm />} />
      </Routes>
      <Footer/>
    </main>
  );
};

export default App;
