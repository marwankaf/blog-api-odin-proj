import { Link, useOutletContext } from 'react-router';
import { apiFetch } from '../api.js';
import PostForm from '../components/PostForm.jsx';

export default function NewPost() {
    const { user } = useOutletContext();
    
    async function save(title, content){
        await apiFetch('/posts', {
            method: "POST",
            body: JSON.stringify({ title, content})
        })
    }

    if(!user) return <p><Link to='/login'>Log in</Link> to write a post.</p>

    return (<PostForm saveLabel="Save as draft" onSave={save} />);
}