import React from "react";
import "../Css/Navbar.css";
import { FaShoppingCart } from "react-icons/fa";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <img
          src={require("../assets/images/watch logo.png")}
          alt="Watch Store"
          className="logo-icon"
        />
       <a href="#" className="logo-name"><h3 className="logo-text">Harsha Watch & Co</h3></a>
        {/* <span className="logo-text">Watch Store</span> */}
      </div>

      <nav className="navbar-center">
        <a className="active" href="#">
          Shop
        </a>
        <a href="#">Men</a>
        <a href="#">Women</a>
        <a href="#">Kids</a>
      </nav>

      <div className="navbar-right">
        <button className="login-btn">Login</button>
        <div className="cart">
          <FaShoppingCart />
          <span className="cart-count">0</span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;