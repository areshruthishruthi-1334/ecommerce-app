import React, { useState } from "react";
import { Link } from "react-router-dom";

function Cart({ cart, removeFromCart }) {

  const [quantity, setQuantity] = useState(
    cart.map(() => 1)
  );


  const increaseQuantity = (index) => {

    const newQuantity = [...quantity];

    newQuantity[index] = newQuantity[index] + 1;

    setQuantity(newQuantity);

  };


  const decreaseQuantity = (index) => {

    const newQuantity = [...quantity];

    if (newQuantity[index] > 1) {
      newQuantity[index] = newQuantity[index] - 1;
    }

    setQuantity(newQuantity);

  };


  const calculateTotal = () => {

    let total = 0;

    cart.forEach((product, index) => {

      const price = Number(
        product.price.replace(/[₹,]/g, "")
      );

      total =
        total + price * quantity[index];

    });

    return total;

  };


  return (

    <div className="home">


      <h1>
        🛒 Shopping Cart
      </h1>


      {
        cart.length === 0 ?


        (

          <h2>
            Your Cart is Empty
          </h2>

        )


        :


        (

          cart.map((product, index) => (

            <div
              className="cart-item"
              key={index}
            >


              <img

                src={product.image}

                alt={product.name}

                width="120"

              />



              <h2>
                {product.name}
              </h2>



              <h3>
                {product.price}
              </h3>



              <button
                onClick={() => decreaseQuantity(index)}
              >
                -
              </button>



              <span
                style={{
                  margin: "0 15px",
                  fontSize: "18px"
                }}
              >
                {quantity[index]}
              </span>



              <button
                onClick={() => increaseQuantity(index)}
              >
                +
              </button>



              <br />
              <br />



              <button

                onClick={() => removeFromCart(index)}

              >
                Remove
              </button>



            </div>

          ))

        )

      }



      <h2>
        Total: ₹{calculateTotal().toLocaleString()}
      </h2>



      {
        cart.length > 0 &&

        <Link to="/checkout">

          <button>
            Proceed to Checkout
          </button>

        </Link>

      }



    </div>

  );

}


export default Cart;