import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../Images/Logo.svg";

const Navbar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    // Sidebar açıq olanda body scroll bağlansın
    document.body.style.overflow = sidebarOpen ? "hidden" : "";
  }, [sidebarOpen]);

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-left">
          <img src={logo} alt="Logo" />
        </div>

        {/* Desktop menyu */}
        <div className="navbar-right desktop-menu">
          <Link to="/">Ana Səhifə</Link>
          <Link to="/events">Tədbirlər</Link>
          <Link to="/courses">Kurslar</Link>
          <Link to="/about">Haqqımızda</Link>
          <Link to="/contact">Əlaqə</Link>
        </div>

        {/* Burger menyu (mobil) */}
        <div className="burger-menu" onClick={toggleSidebar}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>

      {/* Sidebar */}
      <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <button className="close-btn" onClick={toggleSidebar}>
          &times;
        </button>
        <Link to="/" onClick={toggleSidebar}>Ana Səhifə</Link>
        <Link to="/events" onClick={toggleSidebar}>Tədbirlər</Link>
        <Link to="/courses" onClick={toggleSidebar}>Kurslar</Link>
        <Link to="/about" onClick={toggleSidebar}>Haqqımızda</Link>
        <Link to="/contact" onClick={toggleSidebar}>Əlaqə</Link>
      </div>

      {/* Overlay */}
      {sidebarOpen && <div className="overlay" onClick={toggleSidebar}></div>}
    </>
  );
};

export default Navbar;
