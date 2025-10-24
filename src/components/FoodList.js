import React from 'react';
import FoodCard from './FoodCard';
import './FoodList.css';


export default function FoodList({ foods, addToCart }) {
if (foods.length === 0) return <p className="empty">No dishes match your search.</p>;


return (
<div className="food-grid">
{foods.map((f) => (
<FoodCard key={f.id} food={f} addToCart={addToCart} />
))}
</div>
);
}