import { useEffect, useState } from 'react';
import { Link, Outlet } from 'react-router';
import { apiFetch } from './api.js';

export default function App() {
  const [ user, setUser ] = useState(null);

  useEffect(() => {
    if(!localStorage.getItem("token")){
      return;
    }
    apiFetch('/auth/me')
      .then(setUser)
      .catch(() => localStorage.removeItem("token"));
  }, [])

  function logout(){
    localStorage.removeItem("token"); 
    setUser(null);
  }

  return (
    <>
      <header>
        <Link to='/' className="logo">My Blog</Link>
        <nav>
          { user ? (

            <>
              <span>Logged in as {user.username}</span>
              <button onClick={logout}>Log out</button>
            </>

          ) : (

            <>
              <Link to="/login">Log in</Link>
              <Link to="/signup">Sign up</Link>
            </>

          )
          }
        </nav>
      </header>
      <main>
        <Outlet context={{user, setUser}} />
      </main>
    </>
  )
}
      


