import React from "react";
import { Link } from "react-router-dom";

function Checkout() {

  return (

    <div className="home">

      <h1>
        Checkout
      </h1>


      <div className="product-card">

        <h2>
          Enter Delivery Details
        </h2>


        <input
          type="text"
          placeholder="Full Name"
        />


        <br /><br />


        <input
          type="text"
          placeholder="Address"
        />


        <br /><br />


        <input
          type="text"
          placeholder="Phone Number"
        />


        <br /><br />


        <Link to="/payment">

          <button>
            Continue to Payment
          </button>

        </Link>


      </div>


    </div>

  );

}


export default Checkout;