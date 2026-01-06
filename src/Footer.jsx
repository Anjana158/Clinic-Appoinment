import React from 'react'
import { Link } from "react-router-dom";


const Footer = () => {
  return (
    <footer className='app-footer mt-auto'>
        <div className='container'>
          <div className='row gy-4'>
            <div className='col-md-4'>
              <h5 className='footer-title'>ClinicBook</h5>
              <p className='footer-text'>
                ClinicBook helps patient easily find doctors, check availability,
                and book clinic appoinements in just a few clicks.
              </p>
            </div>
            <div className='col-md-4'>
              <h5 className='footer-title'>Quick Links</h5>
              <ul className='footer-links'>
                <li><Link to="/doctors">Find Doctors</Link></li>
                <li><Link to="/my-appointments">My Appointments</Link></li>
                {/* <li><Link to="/login">Login</Link></li>
                <li><Link to="/signup">Sign Up</Link></li> */}
              </ul>
            </div>
            <div className='col-md-4'>
              <h6 className='footer-title'>Contact Us</h6>
              <p className='footer-text mb-1'>📍 Kochi, Kerala, India</p>
              <p className='footer-text mb-1'>📞 +91 987653210</p>
              <p className='footer-text mb-1'>📧 support@clinicbook.com</p>
            </div>
          </div>
          <hr className='footer-divider'/>
            <div className='text-center small footer-copy'>
              © {new Date().getFullYear()} ClinicBook
            </div>
        </div>
    </footer>
  );
}

export default Footer