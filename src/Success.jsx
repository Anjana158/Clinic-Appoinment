import React from 'react'
import { useParams, Link } from 'react-router-dom'

function Success() {
    const { appointmentId } = useParams();
    const appoinements = JSON.parse(localStorage.getItem('appointments') || '[]');
    const ap = appoinements.find(a => a.id === appointmentId);
    if(!ap) return (
        <div className='container py-5'>
            <div className='alert alert-warning'>Appointment not found</div>
        </div>
    );

  return (
    <div className='container py-5'>
        <div className='card mx-auto success-card' style={{maxWidth:620}}>
            <div className='card-body text-center'>
                <div className='success-icon'>✅</div>
                <h3 className='success-title mb-2'>Booking Confirmed</h3>
                <p className='text-muted'>Your Appointment has been successfully scheduled</p>
                <div className='success-details text-started'>
                    <p>Appointment ID: <strong>{ap.id}</strong></p>
                    <p>Patient: <strong>{ap.patient.name}</strong></p>
                    <p>Doctor: <strong>{ap.doctorName}</strong></p>
                    <p>Slot: <strong>{new Date(ap.slot).toLocaleString()}</strong></p>
                    
                </div>
                <div className='success-actions'>
                    <Link to="/my-appointments" className='btn btn-primary me-2'>View My Appointments</Link>
                    <Link to="/doctors" className='btn btn-secondary'>Book another</Link>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Success