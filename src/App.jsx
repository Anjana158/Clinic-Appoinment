import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import Home from './Home';
import Doctors from './Doctors';
import DoctorProfile from './DoctorProfile';
import BookAppoinment from './BookAppoinment';
import Success from './Success';
import MyAppointments from './MyAppointments';
import { Route, Routes } from 'react-router-dom';
import clinicImg from '/public/clinic.jpg';
import Login from './Login';
import Signup from './Signup';


function App() {
  return (
    <>
      <div className="app-root d-flex flex-column min-vh-100">
        <Navbar />
          <main className="flex-grow-1">
            <Routes>
              <Route path="/Clinic-Appoinment" element={<Home />} />
              <Route path="/doctors" element={<Doctors />} />
              <Route path="/doctor/:id" element={<DoctorProfile />} />
              <Route path="/book/:id" element={<BookAppoinment />} />
              <Route path="/success/:appointmentId" element={<Success />} />
              <Route path="/my-appointments" element={<MyAppointments />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />              
            </Routes>
          </main>
         <Footer />
      </div>
    </>
  );
}

export default App
