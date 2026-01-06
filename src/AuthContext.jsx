import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem("user") || "null")
    );    

    function login(email, password) {
        const users = JSON.parse(localStorage.getItem("users") || "[]");
        const found =  users.find(u=> u.email === email && u.password === password);
        if(!found) return false;
        localStorage.setItem("user", JSON.stringify(found));
        setUser(found);
        return true;
    }

    function signup(data){
        const users = JSON.parse(localStorage.getItem("users") || "[]");
        users.push(data);
        localStorage.setItem("users", JSON.stringify(users));
        localStorage.setItem("user", JSON.stringify(data));
        setUser(data);
    }

    function logout(){
        localStorage.removeItem("user");
        setUser(null);
    }

    return(
        <AuthContext.Provider value={{ user,login,signup,logout }}>
            {children}
        </AuthContext.Provider>
    );       
    
}

export const useAuth = () => useContext(AuthContext);

