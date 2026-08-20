# MedCare Plus

## 1. Project Name

MedCare Plus is a hospital appointment application with a React frontend and Express/MongoDB backend.

## 2. Frontend Setup and Run

Open a terminal in the project root and run:

```powershell
npm install --prefix frontend
npm run dev --prefix frontend
```

The frontend runs at `http://localhost:5173`.

To create a production build:

```powershell
npm run build --prefix frontend
```

## 3. Backend Setup and Run

Configure the backend environment variables, then run:

```powershell
npm install --prefix backend
npm start --prefix backend
```

The backend API runs at `http://localhost:5000`.

To seed the doctors into MongoDB:

```powershell
npm run seed:doctors --prefix backend
```

## 4. MongoDB Setup

Install and start MongoDB locally, or use a MongoDB Atlas connection string. The backend connects using the `MONGO_URI` environment variable. The application creates Patient, Doctor, and Appointment documents and uses references from appointments to patients and doctors.

## 5. Required Environment Variables

Create `backend/.env` using `.env.example` as a reference:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/healthcare-app
VITE_API_URL=http://localhost:5000/api/v1
```

`PORT` is the Express server port, `MONGO_URI` is the MongoDB connection string, and `VITE_API_URL` is the frontend base URL for the versioned backend API.

## Folders

- `frontend`: React and Vite client application
- `backend`: Express and MongoDB API
