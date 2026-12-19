import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { apiFetch } from '../api.js';

export default function Signup(){
    const navigate = useNavigate();
    const [ username, setUsername ] = useState("");
    const [ password, setPassword ] = useState("");
    const [ errors, setErrors ] = useState([]);
    
    async function handleSubmit(e){
        e.preventDefault();
        setErrors([]);
        try{
            await apiFetch('/auth/signup', {
                method: "POST",
                body: JSON.stringify({ username, password })
            })
            navigate('/login')
        } catch(err){
            setErrors(err.messages)
        }
    }

    return(
        <form onSubmit={handleSubmit}>
            <h1>Sign up</h1>
            {errors.length > 0 && (
                <ul className='error'>
                    {errors.map((error) => (
                        <li key={error}>{error}</li>
                    ))}
                </ul>
            )}

            <label>
                Username
                <input value={username} onChange={e => setUsername(e.target.value)} required />
            </label>
            <label>
                Password
                <input
                    type='password'
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                />
            </label>
            <button type='submit'>Sign Up</button>
            <p>
                Already have an account? <Link to="/login">Log In</Link>
            </p>
        </form>
    );
}

