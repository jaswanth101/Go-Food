import React from "react";

function Card(){
    return(
        <>
            <div className="card" style={{"width": "18rem", "margin": "5px"}}>
  <img className="card-img-top" src="https://b.zmtcdn.com/data/pictures/9/19309349/2e5ee61817025adffe4f83d6944c851f_o2_featured_v2.jpg?output-format=webp" alt="Spicy Pizza"/>
  <div className="card-body">
    <h5 className="card-title">Veg Spicy Pizza</h5>
    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
    <select className="bg-primary rounded">
        <option>Big</option>
        <option>Medium</option>
        <option>Small</option>
    </select>
  </div>
</div>
        </>
    )
}

export default Card;