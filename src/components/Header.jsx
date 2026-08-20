import "./Header.css";

function Header({ setCurrentPage, cartCount }) {
  return (
    <header className="header">
      <div className="logo">
        Shop<span>Abaya Avenue</span>
      </div>

      <nav className="nav">
        <button onClick={() => setCurrentPage("home")}>
          Home
        </button>

        <button onClick={() => setCurrentPage("auth")}>
          User Portal
        </button>

        <button onClick={() => setCurrentPage("add-product")}>
          Add Product
        </button>

        <button
          className="cart-btn"
          onClick={() => setCurrentPage("cart")}
        >
          🛒 Cart
          <span>{cartCount}</span>
        </button>
      </nav>
    </header>
  );
}

export default Header;