import { Link,useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import { useState } from "react";


export default function Signup(){
    const { signup } = useAuth();
    const nav = useNavigate();
    const [data, setData] = useState({name:"",email:"",password:""});

    const [error, setError] = useState("");

    function validateEmail(email){
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function submit(e) {
        e.preventDefault();

        if(!data.name || !data.email || !data.password){
            setError("All fileds are required");
            return;
        }

        if(!validateEmail(data.email)){
            setError("Enter a valid email address");
            return;
        }

        if(data.password.length <6){
            setError("Password must be at least 6 characters");
            return;
        }

        const users = JSON.parse(localStorage.getItem("users") || "[]");
        const exists = users.find(u => u.email === data.email);
        if(exists){
            setError("Email already registered");
            return;
        }

        signup(data);
        nav("/");
    }

    return (
        <div className="container py-5">
            <div className="card mx-auto p-4" style={{maxWidth:400}}>
                <h4 className="mb-3 text-center">Create Account</h4>
                {error && <div className="alert alert-danger">{error}</div>}

                <form onSubmit={submit}>
                    <input className="form-control mb-2" placeholder="Name" value={data.name} onChange={e=>setData({...data,name:e.target.value})}/>
                    <input className="form-control mb-2" placeholder="Email" value={data.email} onChange={e=>setData({...data,email:e.target.value})}/>
                    <input type="password" className="form-control mb-3" placeholder="Password" value={data.password} onChange={e=>setData({...data,password:e.target.value})}/>
                    <button className="btn btn-primary w-100">Signup</button>
                </form>
                <div className="text-center">
                    <small className="text-muted">
                        Don't have an account? {""} 
                        <Link to="/login" className="fw-semibold text-decoration-none">Login</Link>
                    </small>
                </div>
            </div>
        </div>
    )
}