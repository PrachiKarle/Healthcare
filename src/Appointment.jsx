import React, { useState } from "react";

const Appointment = () => {
  const [ form, setForm ] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    dept: "",
    dr: "",
    msg: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    window.location.reload();
  };
  return (
    <>
      <div className="row m-0 p-0 w-100">
        <img src="/Image/app.jpg" height="100%" width="100%" alt="" />
      </div>
      <div className="container-fluid m-0 py-5 w-100 text-center">
        <div className="col-md-7 col-12 m-auto">
          <h4
            className="fw-bold mb-4 text-center "
            style={{ fontVariant: "small-caps" }}
          >
            Request Appointment
          </h4>

          <form className="row p-3" onSubmit={handleSubmit}>
            <div className="col-md-6 my-3">
              <input
                type="text"
                className="form-control"
                placeholder="Name *"
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="col-md-6 my-3">
              <input
                type="text"
                className="form-control"
                placeholder="Phone *"
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>

            <div className="col-md-6 my-3">
              <input
                type="email"
                className="form-control"
                placeholder="E-mail *"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div className="col-md-6 my-3">
              <input
                type="date"
                className="form-control"
                placeholder="Date *"
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
            </div>

            <div className="col-md-6 my-3">
              <select
                className="form-select"
                onChange={(e) => setForm({ ...form, dept: e.target.value })}
              >
                <option>Departments</option>
                <option>Cardiology</option>
                <option>Dental</option>
                <option>Neurology</option>
              </select>
            </div>

            <div className="col-md-6 my-3">
              <select
                className="form-select"
                Change={(e) => setForm({ ...form, dr: e.target.value })}
              >
                <option>Doctors</option>
                <option>Dr. Smith</option>
                <option>Dr. Adam</option>
                <option>Dr. Eliza</option>
              </select>
            </div>

            <div className="col-12 my-3">
              <textarea
                className="form-control"
                rows="4"
                placeholder="Message *"
                onChange={(e) => setForm({ ...form, msg: e.target.value })}
              ></textarea>
            </div>

            <div className="col-12 my-3">
              <button className="btn btn-primary px-4 py-2">SUBMIT NOW</button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Appointment;
