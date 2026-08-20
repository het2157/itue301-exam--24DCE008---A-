export default function AppointmentCard({ patientName, doctorName, date, timeSlot, status }) {
  return (
    <article className="appointment-card">
      <h2>Appointment</h2>
      <p><strong>Patient:</strong> {patientName}</p>
      <p><strong>Doctor:</strong> {doctorName}</p>
      <p><strong>Date:</strong> {date}</p>
      <p><strong>Time:</strong> {timeSlot}</p>
      <p className={`appointment-status status-${status}`}>
        <strong>Status:</strong> {status}
      </p>
    </article>
  );
}
