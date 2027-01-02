import { useState, useEffect, useRef } from 'react';
import Avatar from './Avatar.jsx';

export default function UserMenu({ user, onLogout }) {
    const [ open, setOpen ] = useState(false);
    const boxRef = useRef(null);
    const buttonRef = useRef(null);

    useEffect(() => {
        if(!open) return

        function handleMouseDown(e) {
            if(!boxRef.current.contains(e.target)) {
                setOpen(false)
            }
        }

        function handleKeyDown(e) {
            if(e.key === "Escape") {
                setOpen(false)
                buttonRef.current.focus();
            }
        }

        document.addEventListener("mousedown", handleMouseDown);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("mousedown", handleMouseDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    },[open]);

    return (
        <div className="user-menu" ref={boxRef}>
            <button 
              ref={buttonRef}
              className="user-button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
            >
                {user.username}
                <Avatar url={user.avatarUrl} size={28} />
            </button>

            {open && (
                <div className="menu">
                    <button className="menu-item" onClick={onLogout} autoFocus>
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                           <path d="M3 21h18" />
                           <path d="M5 21V5a2 2 0 0 1 2-2h7.5" />
                           <path d="M17 13.5V21" />
                           <path d="M13 12v.01" />
                           <path d="M14 7h7" />
                           <path d="M18 4l3 3-3 3" />
                        </svg>
                        Log out
                    </button>
                </div>
            )}
        </div>
    );
}