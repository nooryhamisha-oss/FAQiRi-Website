import React from 'react';
import { Link } from 'react-router-dom';
export default function Navbar(){return <header className="navbar"><div className="container nav-inner"><Link className="logo" to="/">FAQiRi</Link><nav className="nav-links"><Link to="/">Home</Link><Link to="/shop">Shop</Link><Link to="/about">About Us</Link><Link to="/contact">Contact</Link></nav></div></header>}
