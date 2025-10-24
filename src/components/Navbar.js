export default function Navbar({ cartCount, onOpenCart, onSearch, username }) {
  return (
    <nav className="navbar">
      <div className="logo">Delish</div>
      <input
        type="text"
        placeholder="Search food..."
        onChange={(e) => onSearch(e.target.value)}
      />
      <div className="user-info">Hello, {username}</div>
      <button onClick={onOpenCart}>Cart ({cartCount})</button>
    </nav>
  );
}
