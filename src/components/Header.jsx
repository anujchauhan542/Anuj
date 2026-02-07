import { NavLink } from "react-router-dom";

const Header = () => (
  <header>
    <h1>My Modern Website</h1>
    <nav>
      <NavLink to="/" className={({isActive}) => isActive ? "active" : ""}>Home</NavLink>
      <NavLink to="/about" className={({isActive}) => isActive ? "active" : ""}>About</NavLink>
      <NavLink to="/service" className={({isActive}) => isActive ? "active" : ""}>Service</NavLink>
      <NavLink to="/contact" className={({isActive}) => isActive ? "active" : ""}>Contact</NavLink>
      <NavLink to="/login" className={({isActive}) => isActive ? "active" : ""}>Login</NavLink>
    </nav>
  </header>
);

export default Header;
