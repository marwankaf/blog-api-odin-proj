import { useEffect, useState } from 'react';
import { Link, Outlet } from 'react-router';
import { apiFetch } from './api.js';

export default function App() {
  const [ user, setUser ] = useState(null);
  const [ loading, setLoading ] = useState(localStorage.getItem("token") !== null);

  useEffect(() => {
    if(!localStorage.getItem("token")){
      return;
    }
    apiFetch('/auth/me')
      .then(setUser)
      .catch(() => localStorage.removeItem("token"))
      .finally(() => setLoading(false));
  }, [])

  function logout(){
    localStorage.removeItem("token"); 
    setUser(null);
  }

  if(loading) return <p>Loading...</p>

  return (
    <>
      <header>
        <Link to='/' className="logo">Penned</Link>
        <nav>
          { user ? (
            <>
              <Link to="/my-posts">My posts</Link>
              <Link to="/posts/new">New post</Link>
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
      


