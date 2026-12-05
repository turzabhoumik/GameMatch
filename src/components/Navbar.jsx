import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        GAME<span>MATCH</span>
      </Link>
      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/recommendations">Explore Games</NavLink>
        <NavLink to="/compatibility">PC Compatibility</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
