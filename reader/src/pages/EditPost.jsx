import { useState, useEffect } from 'react';
import { Link, useOutletContext, useParams } from 'react-router';
import { apiFetch } from '../api.js';
import PostForm from '../components/PostForm.jsx';

export default function EditPost() {
    const { id } = useParams();
    const { user } = useOutletContext();
    const [ post, setPost ] = useState(null)
    const [ error, setError ] = useState(null);

    useEffect(() => {
        apiFetch(`/posts/${id}`)
          .then(setPost)
          .catch((err) => setError(err.message));
    }, [id])

    async function save(title, content){
        await apiFetch(`/posts/${id}`, {
            method: "PUT",
            body: JSON.stringify({ title, content})
        });
    }

    if(!user) return <p><Link to='/login'>Log in</Link> to edit your posts.</p>
    if(error) return <p className='error'>{error}</p>
    if(!post) return <p>Loading...</p>

    return (
        <PostForm 
          startTitle={post.title}
          startContent={post.content}
          saveLabel="Save changes"
          onSave={save}
        />
    );
}