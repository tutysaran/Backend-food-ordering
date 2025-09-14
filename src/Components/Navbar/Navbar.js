import React from "react";
import { Link } from "react-router-dom";
import { useSearch } from "../../context/SearchContext"; // adjust if needed

const Navbar = () => {
  const { searchTerm, setSearchTerm } = useSearch();

  const navbarStyle = {
    backgroundImage:
      "url('https://i.pinimg.com/736x/ca/f1/0f/caf10f35b13a9ee7e3d7ac59bee53a87.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark sticky-top p-3" style={navbarStyle}>
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold text-white" to="/home">
          COOK<span style={{ color: "#6dbb3f" }}>ING</span>
        </Link>

        {/* Mobile Toggler */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible content */}
        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 text-center gap-lg-3">
            <li className="nav-item">
              <Link className="nav-link text-white" to="/home">𝐇𝐎𝐌𝐄</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/about">𝐀𝐁𝐎𝐔𝐓</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/cart">VIEW CART</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/">𝐋𝐎𝐆𝐎𝐔𝐓</Link>
            </li>
          </ul>

          <form className="d-flex mt-2 mt-lg-0">
            <input
              className="form-control rounded-pill"
              type="search"
              placeholder="Search food..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </form>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
