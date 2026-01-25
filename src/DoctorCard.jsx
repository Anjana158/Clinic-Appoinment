import { format } from 'date-fns'
import React from 'react'
import { Link } from 'react-router-dom';

const DoctorCard = ({doc}) => {
    const sampleSlot = doc.slots && doc.slots.length ? format(new Date(doc.slots[0]), 'dd MMM, yyy - hh:mm a') : 'No slots';
  return (
    <div className='card card-doctor'>
        <img src={`${import.meta.env.BASE_URL}${doctor.image}`} className='doctor-img' alt="{doc.name}" />
        <div className='card-body'>
            <h5 className='card-title'>{doc.name}</h5>
            <p className='mb-1 text-muted'>{doc.special} | {doc.experience} yrs</p>
            <p className='mb-1'>Location: {doc.location}</p>
            <p className='text-muted small'>Next: {sampleSlot}</p>
            <div className='d-flex justify-content-between align-items-center mt-2'>
                <div className='fw-bold'>₹ {doc.fee}</div>            
                <div>
                    <Link to={`/doctor/${doc.id}`} className='btn btn-outline-primary btn-sm me-2'>View</Link>
                    <Link to={`/book/${doc.id}`} className='btn btn-primary btn-sm'>Book</Link>
                </div>
            </div>
        </div>
    </div>
  );
}

export default DoctorCard