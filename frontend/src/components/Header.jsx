import { Link } from 'react-router-dom'

function Header({ cartCount }) {
  return (
    <header className="header">
      <div className="header-left">
        <Link to="/" className="brand">
          FakeStore Shop
        </Link>
      </div>
      <nav className="header-nav">
        <Link to="/" className="nav-link">
          Products
        </Link>
        <Link to="/cart" className="nav-link nav-cart">
          Cart
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>
      </nav>
    </header>
  )
}

export default Header
