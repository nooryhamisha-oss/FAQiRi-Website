import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="faqiri-container nav-inner">
        <Link className="logo" to="/">FAQiRi</Link>
        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/shop">Shop</NavLink>
          <NavLink to="/about">About Us</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/order/sample-1">Order</NavLink>
          <NavLink to="/ai-assistant">AI Assistant</NavLink>
        </nav>
      </div>
    </header>
  );
}
