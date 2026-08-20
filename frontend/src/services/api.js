const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5000/api/v1';

export async function getDoctors() {
  const endpoint = `${API_BASE_URL}/doctors`;
  let response;

  try {
    response = await fetch(endpoint);
  } catch (error) {
    throw new Error(`Cannot connect to the backend at ${endpoint}. Start the Express server on port 5000.`);
  }

  if (!response.ok) throw new Error(`Doctor request failed with status ${response.status}`);
  return response.json();
}

export async function getAppointments() {
  const endpoint = `${API_BASE_URL}/mongo/appointments`;
  let response;

  try {
    response = await fetch(endpoint);
  } catch (error) {
    throw new Error(`Cannot connect to the backend at ${endpoint}. Start the Express server on port 5000.`);
  }

  if (!response.ok) throw new Error(`Appointment request failed with status ${response.status}`);
  return response.json();
}

export async function createAppointment(appointmentData) {
  const endpoint = `${API_BASE_URL}/mongo/appointments`;
  let response;

  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(appointmentData),
    });
  } catch (error) {
    throw new Error(`Cannot connect to the backend at ${endpoint}. Start the Express server on port 5000.`);
  }

  const result = await response.json();
  if (!response.ok) throw new Error(result.error?.message ?? 'Failed to create appointment');
  return result;
}
