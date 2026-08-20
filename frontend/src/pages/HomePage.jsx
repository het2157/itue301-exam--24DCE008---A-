import { useEffect, useState } from 'react';
import AppointmentCard from '../components/AppointmentCard';
import { getAppointments } from '../services/api';

export default function HomePage() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadAppointments() {
      try {
        const savedAppointments = await getAppointments();
        setAppointments(savedAppointments);
      } catch (requestError) {
        setError(requestError.message);
      } finally {
        setLoading(false);
      }
    }

    loadAppointments();
  }, []);

  return (
    <main>
      <h1>MedCare Plus</h1>
      <section aria-labelledby="appointments-heading">
        <h2 id="appointments-heading">Appointments</h2>
        {loading && <p role="status">Loading appointments...</p>}
        {error && <p role="alert">Error: {error}</p>}
        {!loading && !error && appointments.length === 0 && <p>No appointments found.</p>}
        {!loading && !error && (
          <div className="appointment-list">
            {appointments.map((appointment) => (
              <AppointmentCard
                key={appointment._id}
                patientName={appointment.patientId?.name ?? 'Unknown patient'}
                doctorName={appointment.doctorId?.name ?? 'Unknown doctor'}
                date={new Date(appointment.date).toLocaleDateString()}
                timeSlot={appointment.timeSlot}
                status={appointment.status}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
