import { NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function Navbar() {
  const { count } = useCart();

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <NavLink to="/" className="brand">
          Fernweg <span>Supply</span>
        </NavLink>
        <ul className="nav-links">
          <li>
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/catalog" className={({ isActive }) => (isActive ? 'active' : '')}>
              Catalog
            </NavLink>
          </li>
          <li>
            <NavLink to="/cart" className="cart-pill">
              Cart · {count}
            </NavLink>
          </li>
        </ul>
      </div>
    </header>
  );
}
