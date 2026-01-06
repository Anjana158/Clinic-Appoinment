import React from "react";
import { FaCalendarCheck } from "react-icons/fa";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

const Navbar = ()=>{
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
            <div className="container">
                <Link className="navbar-brand d-flex align-items-center" to="/">
                   <FaCalendarCheck style={{marginRight:8}}/> ClinicBook
                </Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navmenu">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navmenu">
                    <ul className="navbar-nav ms-auto align-items-lg-center">
                        <li className="nav-item"><NavLink className="nav-link" to="/">Home</NavLink></li>
                        <li className="nav-item"><NavLink className="nav-link" to="/doctors">Doctors</NavLink></li>
                        <li className="nav-item"><NavLink className="nav-link" to="/my-appointments">My Appoinments</NavLink></li>

                        {!user ? (
                            <>
                                <li className="nav-item"><NavLink className="nav-link" to="/login">Login</NavLink></li> 
                                <li className="nav-item"><NavLink className="nav-link" to="/signup">Signup</NavLink></li>
                            </>
                        ) : (
                            <>
                                <li className="nav-item"><span className="nav-link fw-semibold">Hi, {user.name}</span></li>
                                <li className="nav-item ms-lg-2"><button onClick={handleLogout} className="btn btn-sm btn-light px-3">Logout</button></li>
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </nav>      
    );
}

export default Navbar;