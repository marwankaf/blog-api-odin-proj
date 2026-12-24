import { useState, useEffect } from 'react';
import { Link, useNavigate, useOutletContext, useParams } from 'react-router';
import { apiFetch } from '../api.js';
import TextEditor from '../components/TextEditor.jsx';

export default function EditPost() {
    const { id } = useParams();
    const { user } = useOutletContext();
    const navigate = useNavigate();
    const [ title, setTitle ] = useState("");
    const [ content, setContent ] = useState("");
    const [ loading, setLoading ] = useState(true);
    const [ error, setError ] = useState(null);

    useEffect(() => {
        apiFetch(`/posts/${id}`)
          .then((post) => {
            setTitle(post.title);
            setContent(post.content);
          })
          .catch((err) => setError(err.message))
          .finally(() =>setLoading(false))
    }, [id])

    async function handleSubmit(e){
        e.preventDefault(); 
        setError(null);
        try{
            await apiFetch(`/posts/${id}`, {
                method: "PUT",
                body: JSON.stringify({ title, content})
            })
            navigate('/my-posts')
        } catch(err) {
            setError(err.message);
        }
    }

    if(!user) return <p><Link to='/login'>Log in</Link> to edit your posts.</p>
    if(loading) return <p>Loading...</p>

    return (
        <form onSubmit={handleSubmit} className='post-form'>
            <h1>Edit post</h1>
            {error && <p className='error'>{error}</p>}

            <label>
                Title
                <input value={title} onChange={(e) => setTitle(e.target.value)} required />
            </label>
            <TextEditor value={content} onChange={setContent} />
            <button type="submit">Save changes</button>
        </form>
    )

}