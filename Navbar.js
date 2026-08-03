import { Link } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <div className="logo">
        <h2>ShopEasy</h2>
      </div>

      <div className="search">
        <input
          type="text"
          placeholder="Search products..."
          className="search-box"
        />
      </div>

      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/products">Products</Link>
        </li>

        <li>
          <Link to="/cart">
            Cart ({cartCount})
          </Link>
        </li>

        <li>
          <Link to="/login">Login</Link>
        </li>

        <li>
          <Link to="/register">Register</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;