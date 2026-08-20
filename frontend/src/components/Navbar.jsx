import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <strong>MedCare Plus</strong>
      <div className="navigation-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/doctors">Doctors</NavLink>
        <NavLink to="/booking">Book Appointment</NavLink>
      </div>
    </nav>
  );
}
