import { useState, useEffect } from 'react';
import { Link, useOutletContext, useParams } from 'react-router';
import { apiFetch } from '../api.js';

export default function Comments() {
    const { user } = useOutletContext();
    const { id } = useParams();
    const [ post, setPost ] = useState(null);
    const [ comments, setComments ] = useState([]);
    const [ error, setError ] = useState(null);
    const [ actionError, setActionError ] = useState(null)
    const [ editingId, setEditingId ] = useState(null);
    const [ editText, setEditText ] = useState("");

    useEffect(() => {
        apiFetch(`/posts/${id}`)
          .then(setPost)
          .catch((err) => setError(err.message))
        apiFetch(`/posts/${id}/comments`)
          .then(setComments)
          .catch((err) => setError(err.message))
    }, [id]);

    function startEditing(comment){
        setEditingId(comment.id);
        setEditText(comment.content);
    }

    async function saveEdit(e) {
        e.preventDefault();
        setActionError(null);
        try {
            const updated = await apiFetch(`/posts/${id}/comments/${editingId}`,{
                method: "PUT",
                body: JSON.stringify({ content: editText})
            });
            setComments(comments.map((c) => (c.id === editingId ? {...c, content: updated.content } : c)));
            setEditingId(null);
        } catch(err) {
            setActionError(err.message);
        }
    }

    async function deleteComment(comment){
        if(!window.confirm("Delete this comment?")){
            return
        }
        setActionError(null)
        try {
            await apiFetch(`/posts/${id}/comments/${comment.id}`,{ method: "DELETE"});
            setComments(comments.filter((c) => c.id !== comment.id));
        } catch(err) {
            setActionError(err.message);
        }
    }

    if(error) return <p className='error'>{error}</p>
    if(!post) return <p>Loading...</p>

    return (
        <>
          <p><Link to="/">← All posts</Link></p>
          <h1>Comments on "{post.title}"</h1>
          {actionError && <p className='error'>{actionError}</p>}
          {comments.length === 0 && <p>No comments yet.</p>}
          <ul className='comments'>
            {comments.map((comment) => (
                <li key={comment.id}>
                    {editingId === comment.id ? (
                        <form onSubmit={saveEdit}>
                            <textarea value={editText} onChange={e => setEditText(e.target.value)} required />
                            <div className='actions'>
                                <button type='submit'>Save</button>
                                <button type='button' onClick={() => setEditingId(null)}>Cancel</button>
                            </div>
                        </form>) : (
                            <>
                              <p>{comment.content}</p>
                              <p className='meta'>
                                {comment.author.username}, {new Date(comment.createdAt).toLocaleDateString()}
                              </p>
                              <div className='actions'>
                                {comment.authorId === user.id && (
                                    <button onClick={() => startEditing(comment)}>Edit</button>
                                )}
                                <button className='danger' onClick={() => deleteComment(comment)}>Delete</button>
                              </div>
                            </>
                        )}
                </li>
            ))}
          </ul>
        </>
    )
    
}