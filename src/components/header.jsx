import { Link } from "react-router";
import AddtoCart from "./addtocart";

// Header.jsx
export default function Header() {
  return (
    <header className="header">
      <div className="container">
        <a href="#" className="logo">
          MyShop
        </a>

        <nav className="navbar">
          <Link to={"/"}>Home</Link>
        </nav>

        <AddtoCart />
      </div>
    </header>
  );
}
