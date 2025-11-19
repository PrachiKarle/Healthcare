import React from "react";

export default function Footer() {
  return (
    <>
      <div className="container-fluid m-0 p-0 bg-color text-light">
        <div className="row m-0 p-4">
          {/* Left Section */}
          <div className="mb-5 col-lg-3 col-6">
            <h2 className="text-xl font-bold mb-3">Mold Experts of Oripio</h2>
            <p>📞 470–601–1911</p>
            <p>✉️ contact@Oripio.com</p>
            <p>📍 2271 Rodao Dr SW, Lilburn, GA 30047</p>
            <p>
              ⏰ Monday – Friday: <br /> 8:00 am – 5:00 pm
            </p>
          </div>

          {/* Middle Column 1 */}
          <div className="mb-5 col-lg-3 col-6 ps-5">
            <a className="d-block mb-2 text-light" href="#">
              Home
            </a>
            <a className="d-block mb-2 text-light" href="#">
              About Us
            </a>
            <a className="d-block mb-2 text-light" href="#">
              Services
            </a>
            <a className="d-block mb-2 text-light" href="#">
              Mold Types
            </a>
            <a className="d-block mb-2 text-light" href="#">
              How it Works
            </a>
          </div>

          {/* Middle Column 2 */}
          <div className="mb-5 col-lg-3 col-6 text-light">
            <a className="d-block mb-2 text-light" href="#">
              Equipment
            </a>
            <a className="d-block mb-2 text-light" href="#">
              Service Area
            </a>
            <a className="d-block mb-2 text-light" href="#">
              Why Us
            </a>
            <a className="d-block mb-2 text-light" href="#">
              Gallery
            </a>
          </div>

          {/* Right Column */}
          <div className="mb-5 col-lg-3 col-6 text-light">
            <a className="d-block mb-2 text-light" href="#">
              Reviews
            </a>
            <a className="d-block mb-2 text-light" href="#">
              Order Process
            </a>
            <a className="d-block mb-2 text-light" href="#">
              Pricing
            </a>
            <a className="d-block mb-2 text-light" href="#">
              Contact Us
            </a>
          </div>
        </div>
        <hr />
      </div>

      <div className="text-center py-4 text-lg bg-color fw-bold">
        Design by Prachi
      </div>
    </>
  );
}
