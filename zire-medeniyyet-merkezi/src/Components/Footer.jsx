// src/components/Footer.jsx

import React from "react";

const Footer = () => {
  const footerStyle = {
    width: "100%",
    height: "50px",
    backgroundColor: "#5B525B",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontFamily: "Inter, sans-serif",
    fontWeight: 400,
    fontStyle: "normal",
    fontSize: "15px",
    lineHeight: "23px",
    color: "#FFFFFF",
    opacity: 1,
    userSelect: "none",
    padding: "10px 30px", 
    marginTop: "50px"
  };

  return (
    <footer style={footerStyle}>
      <div>Zirə Mədəniyyət Mərkəzi</div>
      <div>© 2025</div>
    </footer>
  );
};

export default Footer;
