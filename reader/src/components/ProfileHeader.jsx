import { useState, useRef, useEffect } from 'react';
import { apiFetch } from '../api.js';
import Avatar from './Avatar.jsx';
import { PencilIcon, PlusIcon } from './Icons.jsx';

export default function ProfileHeader({ user, setUser, postCount }) {
    const [ menuOpen, setMenuOpen ] = useState(false);
    const [ preview, setPreview ] = useState(null);
    const [ saving, setSaving ] = useState(false);
    const [ error, setError ] = useState(null);
    const boxRef = useRef(null);
    const buttonRef = useRef(null);
    const fileRef = useRef(null);

    useEffect(() => {
        if(!menuOpen) return;

        function handleMouseDown(e) {
            if(!boxRef.current.contains(e.target)){
                setMenuOpen(false);
            }
        }

        function handleKeyDown(e) {
            if(e.key === "Escape"){
                setMenuOpen(false);
                buttonRef.current.focus();
            }
        }
     
        document.addEventListener("mousedown", handleMouseDown);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("mousedown", handleMouseDown);
            document.removeEventListener("keydown", handleKeyDown);
        }
    }, [menuOpen]);

    function toggleMenu() {
        setMenuOpen(!menuOpen);
        setPreview(null);
        setError(null);
    }

    function handleFile(e) {
        const file = e.target.files[0];
        e.target.value = "";
        if(!file) return;
        setMenuOpen(false);
        setError(null);

        if(!file.type.startsWith("image/")) {
            setError("Pick an image file.");
            return;
        }

        if(file.size > 2 * 1024 * 1024){
            setError("Pick an image under 2 MB.")
            return;
        }

        const reader = new FileReader();
        reader.onload = () => setPreview({ file, url: reader.result });
        reader.readAsDataURL(file);
    }

    function closePreview() {
        setPreview(null);
        buttonRef.current.focus();
    }
    
    function handlePreviewKey(e) {
        if(e.key === "Escape"){
            closePreview();
        }
    }

    async function savePhoto() {
        const form = new FormData(); 
        form.append("avatar", preview.file);
        setSaving(true);
        try {
            const updated = await apiFetch('/users/me/avatar', { method: "PUT", body: form });
            setUser(updated);
        } catch(err) {
            setError(err.message)
        }
        setSaving(false);
        closePreview();
    }

    async function removePhoto() {
        setMenuOpen(false); 
        try {
            const updated = await apiFetch('/users/me/avatar', { method: "DELETE" });
            setUser(updated);
        } catch(err) {
            setError(err.message);
        }
        buttonRef.current.focus();
    }

    return(
        <div className='profile'>
            <div className='profile-photo' ref={boxRef}>
                <Avatar url={user.avatarUrl} size={84} />
                <button
                  ref={buttonRef}
                  type="button"
                  className='photo-button'
                  onClick={toggleMenu}
                  aria-label={user.avatarUrl ? "Change or remove your photo" : "Add a profile photo"}
                  aria-expanded={menuOpen}
                >
                    {user.avatarUrl ? <PencilIcon /> : <PlusIcon />}
                </button>

                {menuOpen && (
                    <div className='menu photo-menu'>
                        { user.avatarUrl ? (
                            <>
                              <button type="button" className='menu-item' onClick={() => fileRef.current.click()} autoFocus>
                                Change photo
                              </button>
                               <button type="button" className="menu-item remove" onClick={removePhoto}>
                                Remove photo
                               </button>
                            </>
                        ) : (
                            <button type="button" className='menu-item' onClick={() => fileRef.current.click()} autoFocus>
                                Add photo
                            </button>
                        )}
                    </div>
                )}

                {preview && (
                    <div className='photo-preview' onKeyDown={handlePreviewKey}>
                        <img src={preview.url} alt="Preview of your new photo" />
                        <p className='file-name'>{preview.file.name}</p>
                        <div className='preview-buttons'>
                            <button type="button" onClick={closePreview} autoFocus>Cancel</button>
                            <button type="button" onClick={savePhoto} disabled={saving}>
                                {saving ? "Saving..." : "Save"}
                            </button>
                        </div>
                    </div>
                )}

                <input ref={fileRef} type="file" accept='image/*' onChange={handleFile} hidden />

            </div>

            <div>
                <h1 className='profile-name'>{user.username}</h1>
                <p className="profile-count">{postCount} { postCount === 1 ? "post" : "posts"}</p>
                {error && <p className="error">{error}</p>}
            </div>
        </div>
    );
}