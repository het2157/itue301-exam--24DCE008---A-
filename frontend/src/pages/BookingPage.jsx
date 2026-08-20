import { useState } from 'react';
import { createAppointment } from '../services/api';

export default function BookingPage() {
  const [formData, setFormData] = useState({
    patientName: '',
    patientEmail: '',
    doctorName: '',
    date: '',
    timeSlot: '',
  });
  const [submittedPatient, setSubmittedPatient] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const appointment = await createAppointment(formData);
      setSubmittedPatient(appointment.patientName);
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main>
      <h1>Book an appointment</h1>
      <div className="booking-layout">
        <form className="booking-form" onSubmit={handleSubmit}>
          <label>
            Patient name
            <input name="patientName" value={formData.patientName} onChange={handleChange} required />
          </label>
          <label>
            Patient email
            <input name="patientEmail" type="email" value={formData.patientEmail} onChange={handleChange} required />
          </label>
          <label>
            Doctor name
            <input name="doctorName" value={formData.doctorName} onChange={handleChange} required />
          </label>
          <label>
            Date
            <input name="date" type="date" value={formData.date} onChange={handleChange} required />
          </label>
          <label>
            Time slot
            <input name="timeSlot" value={formData.timeSlot} onChange={handleChange} placeholder="10:00 AM" required />
          </label>
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : 'Book appointment'}
          </button>
          {submitError && <p role="alert">Error: {submitError}</p>}
          {submittedPatient && <p>Appointment request submitted for {submittedPatient}.</p>}
        </form>

        <aside className="appointment-preview" aria-live="polite">
          <h2>Appointment details</h2>
          <p><strong>Patient:</strong> {formData.patientName || 'Not entered'}</p>
          <p><strong>Email:</strong> {formData.patientEmail || 'Not entered'}</p>
          <p><strong>Doctor:</strong> {formData.doctorName || 'Not selected'}</p>
          <p><strong>Date:</strong> {formData.date || 'Not selected'}</p>
          <p><strong>Time slot:</strong> {formData.timeSlot || 'Not selected'}</p>
          <p><strong>Status:</strong> Pending</p>
        </aside>
      </div>
    </main>
  );
}
