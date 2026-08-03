import React, { useState } from "react";
import { Link } from "react-router-dom";


import laptop from "../assets/laptop.jpg";
import smartwatch from "../assets/smartwatch.jpg";
import headphone from "../assets/headphone.jpg";
import phone from "../assets/phone.jpg";



function Products({ addToCart, addToWishlist }) {


  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("All");



  const products = [


    {
      id: 1,
      name: "Laptop",
      price: "₹50,000",
      image: laptop,
      category: "Electronics"
    },


    {
      id: 2,
      name: "Smart Watch",
      price: "₹3,000",
      image: smartwatch,
      category: "Accessories"
    },


    {
      id: 3,
      name: "Headphone",
      price: "₹1,500",
      image: headphone,
      category: "Audio"
    },


    {
      id: 4,
      name: "Smart Phone",
      price: "₹20,000",
      image: phone,
      category: "Electronics"
    }


  ];



  const filteredProducts = products.filter((product)=>{


    const searchMatch =
    product.name
    .toLowerCase()
    .includes(search.toLowerCase());


    const categoryMatch =
    category === "All" ||
    product.category === category;


    return searchMatch && categoryMatch;


  });




  return (


    <div className="home">



      <h1>
        🛍️ All Products
      </h1>



      <input


        type="text"

        className="search-box"

        placeholder="🔍 Search Products..."

        value={search}

        onChange={(e)=>setSearch(e.target.value)}


      />



      <br/><br/>



      <button onClick={()=>setCategory("All")}>
        All
      </button>



      <button onClick={()=>setCategory("Electronics")}>
        Electronics
      </button>



      <button onClick={()=>setCategory("Accessories")}>
        Accessories
      </button>



      <button onClick={()=>setCategory("Audio")}>
        Audio
      </button>





      <div className="home-products">



      {


        filteredProducts.map((product)=>(


          <div
          className="product-card"
          key={product.id}
          >



            <img

            src={product.image}

            alt={product.name}

            />



            <h2>
              {product.name}
            </h2>



            <h3>
              {product.price}
            </h3>



            <button

            onClick={()=>addToCart(product)}

            >

              🛒 Add to Cart

            </button>



            <br/><br/>




            <button

            onClick={()=>addToWishlist(product)}

            >

              ❤️ Wishlist

            </button>



            <br/><br/>




            <Link

            to="/productdetails"

            state={{product:product}}

            >

              <button>

                View Product

              </button>


            </Link>




          </div>


        ))


      }



      </div>



    </div>


  );


}


export default Products;