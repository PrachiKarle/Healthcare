import React from "react";
import './App.css';

const Doctors = () => {
  const data = [
    {
      id: 1,
      name: "Dr. Aisha Verma",
      sp: "MBBS, MD – General Physician",
      body: "8+ years experience. Specialist in adult medicine & lifestyle diseases",
    },
    {
      id: 2,
      name: "Dr. Rohan Kulkarni",
      sp: "MBBS, DCH – Pediatrician",
      body: "Child specialist. Vaccination & growth management expert",
    },
    {
      id: 3,
      name: "Dr. Meera Shah",
      sp: "MBBS, MS – Gynecologist",
      body: "Women’s health specialist. Prenatal & fertility care. Heart care, ECG, and cardiac screenings",
    },
  ];
  return (
    <>

    <h1 className="text-center mt-5 mb-2 fw-bold head1">Our Expert Doctors</h1>
      <div className="container-fluid m-0 p-5  m-auto" >
        <div className="row m-0 p-5 m-auto w-100">
          {data.map((val) => {
            return (
              <div className="col-lg-4 col-md-6 col-12 ">
                <div className="card text-dark hoverbg1" style={{boxShadow:"0 0 5px gray",backgroundColor:"white"}} key={val.id}>
                  <div className="card-header">
                    <h3 className="text-lg font-bold text-gray-900">
                      {val.name}
                    </h3>
                    <p className="text-sm text-indigo-600">{val.sp}</p>
                  </div>
                  <div className="card-body">
                    <p className="text-sm text-indigo-600">{val.body}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Doctors;
