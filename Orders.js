import React from "react";

function Orders({ orders }) {

  return (

    <div className="home">


      <h1>
        📦 My Orders
      </h1>



      {
        orders.length === 0 ?


        (

          <h2>
            No Orders Yet
          </h2>

        )


        :


        (

          orders.map((order, index) => (


            <div
              className="product-card"
              key={order.id}
            >


              <h2>
                Order {index + 1}
              </h2>



              {
                order.products.map((product, i) => (

                  <div key={i}>


                    <img

                      src={product.image}

                      alt={product.name}

                      width="100"

                    />


                    <h3>
                      {product.name}
                    </h3>


                    <p>
                      Price: {product.price}
                    </p>


                  </div>


                ))

              }



              <h3>
                Status: {order.status}
              </h3>


            </div>


          ))

        )

      }


    </div>

  );

}


export default Orders;