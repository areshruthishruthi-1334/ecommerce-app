import React, { useState } from "react";
import { Link } from "react-router-dom";

import laptop from "../assets/laptop.jpg";
import smartwatch from "../assets/smartwatch.jpg";
import headphone from "../assets/headphone.jpg";
import phone from "../assets/phone.jpg";


function Home({ addToCart, addToWishlist }) {


const [search,setSearch] = useState("");


const products=[

{
id:1,
name:"Laptop",
price:"₹50,000",
image:laptop
},

{
id:2,
name:"Smart Watch",
price:"₹3,000",
image:smartwatch
},

{
id:3,
name:"Headphone",
price:"₹1,500",
image:headphone
},

{
id:4,
name:"Smart Phone",
price:"₹20,000",
image:phone
}

];



const filteredProducts = products.filter((product)=>

product.name.toLowerCase()
.includes(search.toLowerCase())

);



return(

<div className="home">


<input

className="search-box"

placeholder="🔍 Search Products..."

value={search}

onChange={(e)=>setSearch(e.target.value)}

/>



<h1>
Welcome to E-Commerce Store
</h1>


<p>
Latest Products at Best Prices
</p>



<div className="home-products">


{

filteredProducts.map((product)=>(


<div className="product-card" key={product.id}>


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


<Link to="/productdetails">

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


export default Home;