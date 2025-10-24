
import React from 'react';
import './Cart.css';


export default function Cart({ isOpen, onClose, cart, total, updateQty, removeFromCart }) {
if (!isOpen) return null;


return (
<div className="cart-overlay">
<div className="cart-panel">
<button className="close" onClick={onClose} aria-label="Close cart">
✕
</button>


<h2>Your order</h2>


{cart.length === 0 ? (
<p className="empty">Your cart is empty.</p>
) : (
<div className="cart-list">
{cart.map((item) => (
<div className="cart-item" key={item.id}>
<img src={item.imageUrl} alt={item.name} />
<div className="meta">
<h4>{item.name}</h4>
<div className="qty">
<button onClick={() => updateQty(item.id, item.qty - 1)}>-</button>
<span>{item.qty}</span>
<button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
</div>
<div className="line">₹{item.price * item.qty}</div>
</div>
<button className="remove" onClick={() => removeFromCart(item.id)}>
Remove
</button>
</div>
))}


<div className="cart-total">
<strong>Total: ₹{total}</strong>
<button
className="checkout"
onClick={() => {
alert(`Thanks! Checkout total: ₹${total.toFixed(2)}`);
onClose();
}}
>
Checkout
</button>
</div>
</div>
)}
</div>
</div>
);
}