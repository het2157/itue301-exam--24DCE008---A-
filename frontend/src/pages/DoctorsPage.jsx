import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDoctors } from '../services/api';

export default function DoctorsPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadDoctors() {
      try {
        const doctors = await getDoctors();
        setData(doctors);
      } catch (requestError) {
        setError(requestError.message);
      } finally {
        setLoading(false);
      }
    }

    loadDoctors();
  }, []);

  if (loading) {
    return <main><p role="status">Loading doctors...</p></main>;
  }

  if (error) {
    return <main><p role="alert">Error: {error}</p></main>;
  }

  return (
    <main>
      <h1>Doctors</h1>
      <p>Browse available doctors and their specialisations.</p>
      <section className="doctor-list" aria-label="Doctors">
        {data.map((doctor) => (
          <article className="doctor-card" key={doctor.id}>
            <h2>{doctor.name}</h2>
            <p><strong>Specialisation:</strong> {doctor.specialisation}</p>
            <p><strong>Availability:</strong> {doctor.available ? 'Available' : 'Unavailable'}</p>
            <Link className="book-doctor-button" to="/booking">Book Appointment</Link>
          </article>
        ))}
      </section>
    </main>
  );
}
