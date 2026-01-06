import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { useAuth } from './AuthContext';



function MyAppointments() {
    const [appoinements, setAppointments] = useState([]);
    
    const { user } = useAuth();

    useEffect(()=>{
        if (!user) return;

        const all = JSON.parse(localStorage.getItem('appointments') || '[]');
        const myAppoin = all.filter(a=>a.userEmail === user.email);
        setAppointments(myAppoin.reverse());
    },[user]);

    function cancel(id){
        if(!confirm('Cancel this appoinment?')) return;
        const ex = JSON.parse(localStorage.getItem('appointments') || '[]').filter(a=>a.id !== id);
        localStorage.setItem('appointments', JSON.stringify(ex));
        setAppointments(ex);
    }
  return (
    <div className='container py-4'>
        <h4>My Appointments</h4>
        {appoinements.length === 0 && (
            <div className='alert alert-info mt-3'>You have no appoinements yet. <Link to="/doctors">Book one</Link></div>
        )}

        <div className='row g-3 mt-2'>
            {appoinements.map(a=> (
                <div key={a.id} className='col-12 col-md-6'>
                    <div className='card'>
                        <div className='card-body'>
                            <div className='d-flex justify-content-between'>
                                <div>
                                    <h6 className='mb-1'>{a.doctorName}</h6>
                                    <p className='mb-1 text-muted'>{new Date(a.slot).toLocaleString()}</p>
                                    <p className='mb-1'>Patient: {a.patient.name} | {a.patient.phone}</p>
                                </div>
                                <div className='text-end'>
                                    <div className='mb-2 fw-bold'>₹ {a.fee}</div>
                                    <button className='btn btn-sm btn-outline-danger' onClick={()=>cancel(a.id)}>Cancel</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default MyAppointments