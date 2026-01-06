import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import { useState } from "react";

export default function Login(){
    const { login } = useAuth();
    const nav = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    function submit(e){
        e.preventDefault();
        if(!login(email,password)){
            setError("Invalid credentials");
            return;
        }
        nav("/");
    }

    return (
        <div className="container py-5">
            <div className="card mx-auto p-4" style={{maxWidth:400}}>
                <h4 className="mb-3 text-center">Login</h4>
                {error && <div className="alert alert-danger">{error}</div>}
                <form onSubmit={submit}>
                    <input className="form-control mb-2" placeholder="Email" onChange={e=>setEmail(e.target.value)}/>
                    <input type="password" className="form-control mb-3" placeholder="password" onChange={e=>setPassword(e.target.value)}/>
                    <button className="btn btn-primary w-100">Login</button>
                </form>
                <div className="text-center">
                    <small className="text-muted">
                        Don't have an account? {""} 
                        <Link to="/signup" className="fw-semibold text-decoration-none">Signup</Link>
                    </small>
                </div>
            </div>
        </div>
    );
}