import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import doctors from './DoctorsData';
import DoctorCard from './DoctorCard';

function Doctors()  {
    const [searchParams] = useSearchParams();
    const qSpecial = searchParams.get('s') || '';
    const [query,setQuery] = useState('');
    const [special, setSpecial] = useState(qSpecial);

    const filtered = doctors.filter(d=>{
        if(special && special !== '' && d.special !== special) return false;
        if(query && !(d.name.toLocaleLowerCase().includes(query.toLocaleLowerCase()) || d.special.toLocaleLowerCase().includes(query.toLocaleLowerCase()))) return false;
        return true;
    });

  return (
    <div className='container py-4'>
        <div className='d-flex justify-content-between align-items-center mb-3'>
            <h4>Doctors</h4>
            <div className='d-flex gap-2'>
                <input className='form-control' style={{minWidth:220}} placeholder="Search name or Specialty" value={query} onChange={e=>setQuery(e.target.value)}/>
                <select className='form-select' style={{width:180}} value={special} onChange={e=>setSpecial(e.target.value)} >
                    <option value="">All Specialties</option>
                    {[...new Set(doctors.map(d=>d.special))].map(s=> <option key={s} value={s}>{s}</option>)}
                </select>
            </div>
        </div>

        <div className='row g-3'>
            {filtered.length ? filtered.map(d=>(
                <div key={d.id} className='col-12 col-md-4'>
                    <DoctorCard doc={d} />
                </div>
            )) : (
                <div className='col-12'>
                    <div className='alert alert-info'> No doctors found</div>
                </div>
            )}
        </div>
    </div>
  )
}

export default Doctors