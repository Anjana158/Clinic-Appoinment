import React from 'react'
import { Link } from 'react-router-dom';
import doctors from './DoctorsData';
import DoctorCard from './DoctorCard';

const uniqueSpecialties = [...new Set(doctors.map(d=>d.special))];

function Home() {
  return (
    <div>
        <header className='header-banner'>
            <div className='container'>
                <div className='row align-items-center'>
                    <div className='col-md-7'>
                        <h1>Book a Clinic Appoinment in a few clicks</h1>
                        <p className='lead text-muted'>Find Specialists, view available slots, and book instantly</p>
                        <Link className='btn btn-primary' to='/doctors'>Find Doctors</Link>
                    </div>
                    <div className='col-md-5 d-none d-md-block'>
                        <img src="/Clinic-Appoinment/clinic.jpg" alt="clinic" style={{ width:'100%'}} />
                    </div>
                </div>
            </div>
        </header>

        <section className="py-5 specialties-section">
            <div className="container">
                <div className="text-center mb-4">
                <h3 className="section-title">Popular Specialties</h3>
                <p className="section-subtitle">
                    Choose from our most consulted medical specialists
                </p>
                </div>

                <div className="row g-3 justify-content-center">
                {uniqueSpecialties.map((s) => (
                    <div key={s} className="col-6 col-sm-4 col-md-3">
                    <Link
                        to={`/doctors?s=${encodeURIComponent(s)}`}
                        className="specialty-card"
                    >
                        <span>{s}</span>
                    </Link>
                    </div>
                ))}
                </div>
            </div>
        </section>


        <section className="py-5 top-doctors-section">
            <div className="container">
                <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="section-title">Top Doctors</h5>
                <Link to="/doctors" className="view-all-link">
                    View all →
                </Link>
                </div>

                <div className="row g-4">
                {doctors.slice(0, 3).map(d => (
                    <div key={d.id} className="col-12 col-md-4">
                    <DoctorCard doc={d} />
                    </div>
                ))}
                </div>
            </div>
        </section>

    </div>
  );
}

export default Home