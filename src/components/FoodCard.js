import React from 'react';
import './FoodCard.css';


export default function FoodCard({ food, addToCart }) {
return (
<div className="food-card">
<div className="food-image">
<img
src={food.imageUrl}
alt={food.name}
onError={(e) => {
// simple fallback: hide broken image and show background color
e.target.style.display = 'none';
e.target.parentNode.classList.add('image-fallback');
}}
/>
</div>


<div className="food-body">
<h3>{food.name}</h3>
<p className="desc">{food.description}</p>


<div className="card-footer">
<div className="price">₹{food.price}</div>
<button className="btn" onClick={() => addToCart(food)}>
Add to cart
</button>
</div>
</div>
</div>
);
}