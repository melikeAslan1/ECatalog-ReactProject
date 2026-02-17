import { Link } from "react-router-dom";

function Navbar() {
  return (
   <nav className="navbar">
  <h1 className="text-xl font-bold tracking-wide">
    E-Ticaret Katalog
  </h1>

  <div className="flex gap-6">
    <Link to="/" className="nav-link">
      Ürünler
    </Link>
    <Link to="/add" className="nav-link">
      Ürün Ekle
    </Link>
  </div>
</nav>

  );
}

export default Navbar;
