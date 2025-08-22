import React, { useState } from "react";

function BookingForm({ service }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ date: "", guests: "", contact: "" });

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = () => {
    alert("Booking Confirmed!\n" + JSON.stringify(form));
  }

  return (
    <div className="booking-form">
      {step === 1 &&(
        <div className="form-step">
          <h3>Select Date</h3>
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="form-input"
          />
          <button onClick={nextStep} className="btn btn-next">Next</button>
        </div>
      )}

      {step === 2 && (
        <div className="form-step">
          <h3>Guests</h3>
          <input
            type="number"
            placeholder="Number of Guests"
            value={form.guests}
            onChange={(e) => setForm({ ...form, guests: e.target.value })}
            className="form-input"
          />
          <div className="btn-group">
            <button onClick={prevStep} className="btn btn-back">Back</button>
            <button onClick={nextStep} className="btn btn-next">Next</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="form-step">
          <h3>Contact Info</h3>
          <input
            type="text"
            placeholder="Your Email"
            value={form.contact}
            onChange={(e) => setForm({ ...form, contact: e.target.value })}
            className="form-input"
          />
          <div className="btn-group">
            <button onClick={prevStep} className="btn btn-back">Back</button>
            <button onClick={handleSubmit} className="btn btn-confirm">Confirm</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default BookingForm;
