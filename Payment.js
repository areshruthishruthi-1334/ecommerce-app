import React from "react";
import { Link } from "react-router-dom";


function Payment({ cart, placeOrder }) {


  const handlePayment = () => {

    placeOrder();

  };



  return (

    <div className="home">


      <h1>
        💳 Payment Page
      </h1>



      <div className="product-card">


        <h2>
          Order Summary
        </h2>



        {
          cart.length === 0 ?

          (

            <h3>
              No Products in Cart
            </h3>

          )

          :

          (

            cart.map((product, index) => (

              <div key={index}>

                <h3>
                  {product.name}
                </h3>

                <p>
                  Price: {product.price}
                </p>


              </div>

            ))

          )

        }




        <h3>
          Choose Payment Method
        </h3>



        <select>

          <option>
            UPI
          </option>


          <option>
            Credit Card
          </option>


          <option>
            Debit Card
          </option>


          <option>
            Cash On Delivery
          </option>


        </select>



        <br />
        <br />



        <Link to="/success">

          <button onClick={handlePayment}>
            Pay Now
          </button>

        </Link>



      </div>



    </div>

  );

}


export default Payment;