import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router';
import { apiFetch } from './api.js';
import UserMenu from './components/UserMenu.jsx';

export default function App() {
  const [ user, setUser ] = useState(null);
  const [ loading, setLoading ] = useState(localStorage.getItem("token") !== null);
  const navigate = useNavigate();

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
    navigate('/');
  }

  if(loading) return <p>Loading...</p>

  return (
    <>
      <header>
        <Link to='/' className="logo">Penned</Link>
        <nav>
          <NavLink to='/' end className="nav-link">Home</NavLink>
          { user ? (
            <>
              <NavLink to="/my-posts" className="nav-link">My posts</NavLink>
              <NavLink to="/posts/new" className="nav-link">New post</NavLink>
            </>
          ) : (
            <>
              <NavLink to="/login" className="nav-link">Log in</NavLink>
              <NavLink to="/signup" className="nav-link signup">Sign up</NavLink>
            </>
          )
          }
        </nav>
        {user && <UserMenu user={user} onLogout={logout}/>}
      </header>
      <main>
        <Outlet context={{user, setUser}} />
      </main>
    </>
  )
}
      


