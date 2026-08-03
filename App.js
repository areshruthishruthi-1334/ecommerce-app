import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";


import Home from "./pages/Home";
import Login from "./pages/Login";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import ProductDetails from "./pages/ProductDetails";
import Checkout from "./pages/Checkout";
import Payment from "./pages/Payment";
import OrderSuccess from "./pages/OrderSuccess";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";


import "./App.css";



function App() {


  const [cart, setCart] = useState([]);

  const [wishlist, setWishlist] = useState([]);

  const [orders, setOrders] = useState([]);



  // Add to Cart

  const addToCart = (product) => {

    setCart([
      ...cart,
      product
    ]);

  };



  // Remove Cart

  const removeFromCart = (index) => {

    setCart(
      cart.filter((_, i) => i !== index)
    );

  };



  // Add Wishlist

  const addToWishlist = (product) => {


    const exists = wishlist.find(
      (item)=>item.id === product.id
    );


    if(!exists){

      setWishlist([
        ...wishlist,
        product
      ]);

    }

  };



  // Remove Wishlist

  const removeFromWishlist = (index)=>{

    setWishlist(
      wishlist.filter((_,i)=>i!==index)
    );

  };



  // Place Order

  const placeOrder = ()=>{


    const newOrder={

      id:Date.now(),

      products:cart,

      status:"Order Placed"

    };


    setOrders([

      ...orders,

      newOrder

    ]);


    setCart([]);


  };




  return (

    <BrowserRouter>


      <nav className="navbar">


        <Link to="/">
          🏠 Home
        </Link>



        <Link to="/login">
          🔐 Login
        </Link>



        <Link to="/products">
          🛍️ Products
        </Link>



        <Link to="/wishlist">
          ❤️ Wishlist ({wishlist.length})
        </Link>



        <Link to="/cart">
          🛒 Cart ({cart.length})
        </Link>



        <Link to="/orders">
          📦 Orders
        </Link>



        <Link to="/profile">
          👤 Profile
        </Link>


      </nav>





      <Routes>



        <Route

          path="/"

          element={
            <Home
              addToCart={addToCart}
              addToWishlist={addToWishlist}
            />
          }

        />



        <Route

          path="/login"

          element={<Login />}

        />



        <Route

          path="/products"

          element={
            <Products
              addToCart={addToCart}
              addToWishlist={addToWishlist}
            />
          }

        />



        <Route

          path="/cart"

          element={
            <Cart
              cart={cart}
              removeFromCart={removeFromCart}
            />
          }

        />



        <Route

          path="/wishlist"

          element={
            <Wishlist
              wishlist={wishlist}
              removeFromWishlist={removeFromWishlist}
            />
          }

        />



        <Route

          path="/productdetails"

          element={<ProductDetails />}

        />



        <Route

          path="/checkout"

          element={<Checkout />}

        />



        <Route

          path="/payment"

          element={
            <Payment
              cart={cart}
              placeOrder={placeOrder}
            />
          }

        />



        <Route

          path="/success"

          element={<OrderSuccess />}

        />



        <Route

          path="/orders"

          element={
            <Orders
              orders={orders}
            />
          }

        />



        <Route

          path="/profile"

          element={<Profile />}

        />


      </Routes>



    </BrowserRouter>

  );

}



export default App;