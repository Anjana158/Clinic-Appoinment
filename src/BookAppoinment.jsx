import React, { useEffect, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import doctors from './DoctorsData';
import { format } from 'date-fns';
import { useAuth } from './AuthContext';


function BookAppoinment () {
    const {id} = useParams();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const {user} = useAuth();
    useEffect(()=>{
        if(!user){
            navigate("/login");
        }
    }, [user]);

    const doc = doctors.find(d => d.id === id);
    const preSlot = searchParams.get('slot') || '';

    const [patient,setPatient] = useState({name:'',age:'',gender:'',phone:''});
    const [slot,setSlot] = useState(preSlot || (doc && doc.slots && doc.slots[0]) || '');    
    const [error,setError] = useState('');

    useEffect(()=>{
        if(preSlot) setSlot(preSlot);
    },[preSlot]);

    if(!doc) return <div className='container py-5'>
        <div className='alert alert-danger'>Doctor not found</div>
    </div>;

    function handleChange(e){
        const {name,value} = e.target;
        setPatient(prev=>({...prev,[name]:value}));
    }

    function handleSubmit(e){
        e.preventDefault();
        if(!patient.name || !patient.phone || !slot) {
            setError('Please fill all  fields');
            return;
        }

        if(!/^[6-9]\d{9}$/.test(patient.phone)){
            setError('Enter a valid 10-digit mobile number');
            return;
        }

        const appoinment = {
            id: 'ap_' + Date.now(),
            userEmail: user.email,
            doctorId: doc.id,
            doctorName: doc.name,
            slot,
            patient,
            fee: doc.fee,
            createdAt: new Date().toISOString()
        };

        const existing = JSON.parse(localStorage.getItem('appointments') || '[]');
        existing.push(appoinment);
        localStorage.setItem('appointments',JSON.stringify(existing));

        navigate(`/success/${appoinment.id}`);
    }

  return (
    <div className='container py-4'>
        <h4>Book with {doc.name}</h4>
        <div className='row mt-3'>
            <div className='col-md-6'>
                <form onSubmit={handleSubmit}>
                    <div className='mb-2'>
                        <label className="form-lable">Patient Name</label>
                        <input name='name' value={patient.name} onChange={handleChange} className='form-control'/>
                    </div>
                    <div className='row'>
                        <div className='col-6 mb-2'>
                            <label className='form-lable'>Age</label>
                            <input name='age' value={patient.age} type='text' onChange={handleChange} className='form-control'/>
                        </div>
                        <div className='col-6 mb-2'>
                            <label className='form-lable'>Phone</label>
                            <input name='phone' value={patient.phone} onChange={handleChange} className='form-control'/>
                        </div>
                    </div>
                    <div className='mb-2'>
                        <label className='form-label'>Gender</label>
                        <select name="gender" value={patient.gender} onChange={handleChange} className='form-select'>
                            <option value="">Select gender</option>
                            <option>Male</option>
                            <option>Female</option>
                            <option>Other</option>
                        </select>
                    </div>

                    <div className='mb-2'>
                        <label className='form-label'>Choose Slot</label>
                        <select className='form-select' value={slot} onChange={e=>setSlot(e.target.value)}>
                            <option value="">Select a slot</option>
                            {doc.slots.map(s=>(
                                <option key={s} value={s}>{format(new Date(s), 'dd MMM, yyyy - hh:mm a')}</option>
                            ))}
                        </select>
                    </div>

                    {error && <div className='alert alert-danger'>{error}</div>}

                    <div className='d-flex gap-2 align-items-center'> 
                        <button className='btn btn-primary' type='submit'>Confirm and Pay (₹ {doc.fee})</button>
                        <button type='button' className='btn btn-outline-secondary' onClick={()=>window.history.back()}>Cancel</button>
                    </div>
                </form>
            </div>
            <div className='col-md-6'>
                <div className='card'>
                    <div className='card-body'>
                        <h4>Appointment summary</h4>
                        <p className='mb-1'><strong>Doctor:</strong> {doc.name}</p>
                        <p className='mb-1'><strong>Specialty:</strong> {doc.special}</p>
                        <p className='mb-1'><strong>Fee:</strong> ₹ {doc.fee}</p>
                        <p className='mb-1'><strong>Selected slot:</strong> {slot? format(new Date(slot), 'dd MMM, yyyy - hh:mm a') : '—'}</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default BookAppoinment