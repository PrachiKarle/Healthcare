import React from "react";
import { NavLink } from "react-router-dom";
import "./App.css";
import Doctors from "./Doctors";

const Home = () => {
  const data = [
    {
      id: 1,
      title: "General Consultation",
      body: "Complete health check-ups. Diagnosis and personalised treatment. Follow-up and guidance",
    },
    {
      id: 2,
      title: "Emergency Care",
      body: "24/7 urgent medical support. Rapid assessment. Immediate treatment plans",
    },
    {
      id: 3,
      title: "Preventive Healthcare",
      body: "Vaccinations. Routine screenings. Health risk assessment. Long-term monitoring",
    },
    {
      id: 4,
      title: "General Medicine",
      body: "Diagnosis & treatment of common illnesses. Lifestyle & diet guidance. Daily OPD consultations",
    },
    {
      id: 5,
      title: "Pediatric Care",
      body: "Child growth monitoring. Vaccinations & routine check-ups. Dermatology, ENT, Orthopedic.",
    },
    {
      id: 6,
      title: "Cardiology Check-ups",
      body: "Heart health evaluation. ECG, blood pressure monitoring. Prenatal & postnatal care",
    },
  ];
  return (
    <>
      <div
        className="row m-0 p-0 bg-color"
        style={{ backgroundColor: "#125ACF" }}
      >
        <div className="col-md-6 col-12 p-5 ">
          <h1 className="fw-bold display-4 text-light ">
            Book Your Doctor Appointment Online.
          </h1>

          <h5 className="text-light mt-4 w-75">
            A Healthier Tomorrow Starts Today Schedule Your Appointment! Your
            Wellness. Our Expertise: Set Up Your Appointment Today.
          </h5>

          <NavLink to="/appointment" className="nav-link mt-5">
            <button
              className="btn text-dark"
              style={{ backgroundColor: "white" }}
            >
              Book an Appointment
            </button>
          </NavLink>
        </div>
        <div className="col-md-6 col-12 p-2">
          <img src="/Image/doctor.png" height="100%" width="100%" alt="" />
        </div>
      </div>

      <h1 className="head1 text-center pt-lg-5 p-md-4 p-3 fw-bold">Our services</h1>
      <div className="container-fluid m-0 p-0 w-75 m-auto">
        <div className="row m-0 p-md-4 p-3">
          {data.map((val, i) => {
            return (
              <div className="col-lg-4 col-md-6 col-12 p-4">
                <div
                  className="card w-100 bg-color p-3 text-light hoverbg"
                  key={i}
                  style={{ minHeight: "150px" }}
                >
                  <div className="card-title text-center">
                    <h4>{val.title}</h4>
                  </div>
                  <div className="card-body">{val.body}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Doctors />
    </>
  );
};

export default Home;
