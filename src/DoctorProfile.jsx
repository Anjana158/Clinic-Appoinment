import { format } from 'date-fns';
import React from 'react'
import { Link, useParams } from 'react-router-dom'
import doctors from './DoctorsData';

function DoctorProfile() {
    const {id} = useParams();
    const doc = doctors.find(d=>d.id=== id);
    if(!doc) return <div className='container py-5'>
        <div className='alert alert-danger'>
            Doctor not found
        </div>
    </div>
  return (
    <div className='container py-4'>
        <div className='row'>
            <div className='col-md-4'>
                <img src={`${import.meta.env.BASE_URL}${doctor.image}`} alt="{doc.name}" className='doctor-img' />
            </div>
            <div className='col-md-8'>
                <h2>{doc.name}</h2>
                <p className='text-muted'>{doc.special} | {doc.experience} years | {doc.location}</p>
                <p>{doc.about}</p>

                <h6>Available Slots</h6>
                <div className='d-flex flex-wrap'>
                    {doc.slots.map(s=>(
                        <div key={s} className='me-2 mb-2'>
                            <Link to={`/book/${doc.id}?slot=${encodeURIComponent(s)}`} className='btn btn-outline-primary btn-sm'>{format(new Date(s), 'dd MMM yyyy - hh:mm a')}</Link>
                        </div>
                    ))}
                </div>

                <div className='mt-3'>
                    <Link to={`/book/${doc.id}`} className='btn btn-primary'>Book Appoinment</Link>
                    <Link to="/doctors" className='btn btn-primary ms-2'>Back to list</Link>
                </div>
            </div>
        </div>
    </div>
  )
}

export default DoctorProfile