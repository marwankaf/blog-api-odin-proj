import { useState } from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router';
import { apiFetch } from '../api.js';
import TextEditor from '../components/TextEditor.jsx';

export default function NewPost() {
    const { user } = useOutletContext();
    const navigate = useNavigate();
    const [ title, setTitle ] = useState("");
    const [ content, setContent ] = useState("");
    const [ error, setError ] = useState(null);

    async function handleSubmit(e){
        e.preventDefault();
        setError(null);
        try{
            await apiFetch('/posts', {
                method: "POST",
                body: JSON.stringify({ title, content})
            });
            navigate('/my-posts');

        } catch(err) { 
            setError(err.message);
        }
    }

    if(!user) return <p><Link to='/login'>Log in</Link> to write a post.</p>

    return (
        <form onSubmit={handleSubmit} className='post-form'>
            <h1>New post</h1>
            {error && <p className='error'>{error}</p>}
            <label>
               Title 
               <input value={title} onChange={(e) => setTitle(e.target.value)} required />
            </label>
            <TextEditor value={content} onChange={setContent} />
            <button type="submit">Save as draft</button>
        </form>
    );
}