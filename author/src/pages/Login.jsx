import { useState } from "react";
import { apiFetch } from "../api.js";

export default function Login({ setUser }){
    const [ username, setUsername ] = useState("");
    const [ password, setPassword ] = useState("");
    const [ error, setError ] = useState(null);

    async function handleSubmit(e){
        e.preventDefault();
        setError(null);
        try{
            const { token }= await apiFetch('/auth/login', {
                method: "POST",
                body: JSON.stringify({ username, password })
            });
            localStorage.setItem("token", token);
            const me = await apiFetch("/auth/me");
            if (me.role !== "AUTHOR") {
              localStorage.removeItem("token");
              setError("Only authors have access to this site.");
              return;
            }
            setUser(me);
        } catch(err){
            setError(err.message)
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <h1>Log in</h1>
            { error && <p className="error">{error}</p>}
            <label>
                Username
                <input value={username} onChange={(e) => setUsername(e.target.value)} required />
            </label>
            <label>
                Password
                <input 
                  type='password'
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
            </label>
            <button type="submit">Log in</button>
        </form>
    );
}