import React from "react";
import { NavLink } from "react-router-dom";
import "./App.css";

const Navbar = () => {
  return (
    <>
      <nav className="navbar navbar-expand-md text-dark px-5 py-3">
        <NavLink
          to="#"
          className="nav-brand text-dark fw-bold text-decoration-none h4 head1"
        >
          Oripio
        </NavLink>

        <button
          className="navbar-toggler bg-light text-dark"
          data-bs-toggle="nav"
          data-bs-target="#n1"
        >
          <span className="navbar-toggler-icon text-dark"></span>
        </button>

        <div className="navbar-collapse collapse nav" id="n1">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item mt-2 mx-3">
              <NavLink to="/" className="nav-link head1">
                Home
              </NavLink>
            </li>
            <li className="nav-item mt-2 mx-3">
              <NavLink to="/about" className="nav-link head1">
                About Us
              </NavLink>
            </li>
            <li className="nav-item mt-2 mx-3">
              <NavLink to="/departments" className="nav-link head1">
                Departments
              </NavLink>
            </li>
            <li className="nav-item mt-2 mx-3">
              <NavLink to="/testimonial" className="nav-link head1">
                Testimonial
              </NavLink>
            </li>
            <li className="nav-item mt-2 mx-3">
              <NavLink to="/contact" className="nav-link head1">
                Contact
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/appointment" className="nav-link">
                <button
                  className="head1 btn text-light"
                  style={{ backgroundColor: "#125ACF" }}
                >
                  Book an Appointment
                </button>
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
