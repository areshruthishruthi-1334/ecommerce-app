import React from "react";
import { Link } from "react-router-dom";

function OrderSuccess() {
  return (
    <div className="home">
      <h1>🎉 Order Placed Successfully!</h1>

      <h2>Thank You for Shopping!</h2>

      <p>Your payment was successful.</p>

      <p>Your order will be delivered soon.</p>

      <Link to="/">
        <button>Continue Shopping</button>
      </Link>
    </div>
  );
}

export default OrderSuccess;