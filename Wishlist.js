import React from "react";

function Wishlist({ wishlist, removeFromWishlist }) {

  return (
    <div className="home">

      <h1>❤️ My Wishlist</h1>

      {
        wishlist.length === 0 ? (

          <h2>Your Wishlist is Empty</h2>

        ) : (

          <div className="home-products">

            {
              wishlist.map((product, index) => (

                <div className="product-card" key={index}>

                  <img
                    src={product.image}
                    alt={product.name}
                  />

                  <h2>{product.name}</h2>

                  <h3>{product.price}</h3>


                  <button
                    onClick={() => removeFromWishlist(index)}
                  >
                    Remove
                  </button>


                </div>

              ))
            }

          </div>

        )
      }

    </div>
  );
}

export default Wishlist;