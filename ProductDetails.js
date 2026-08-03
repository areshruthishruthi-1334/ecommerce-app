import React,{useState} from "react";


function ProductDetails(){


const [review,setReview]=useState("");

const [reviews,setReviews]=useState([]);


const addReview=()=>{

if(review){

setReviews([...reviews,review]);

setReview("");

}

};



return(

<div className="home">


<h1>
Product Details
</h1>


<div className="product-card">


<h2>
Laptop
</h2>


<h3>
₹50,000
</h3>



<h2>
⭐⭐⭐⭐⭐
</h2>



<textarea

placeholder="Write your review..."

value={review}

onChange={(e)=>setReview(e.target.value)}

></textarea>



<br/><br/>


<button onClick={addReview}>
Submit Review
</button>


</div>



<h2>
Customer Reviews
</h2>



{

reviews.map((r,index)=>(

<p key={index}>
⭐ {r}
</p>

))

}



</div>

);

}


export default ProductDetails;