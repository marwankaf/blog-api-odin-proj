import { useState, useEffect } from 'react';
import { Link, useParams, useOutletContext } from 'react-router';
import DOMPurify from "dompurify";
import { apiFetch } from '../api.js';

export default function PostPage(){
    const { id } = useParams();
    const { user } = useOutletContext();
    const [ post, setPost ] = useState(null);
    const [ comments, setComments ] = useState([]);
    const [ error, setError ] = useState(null);
    const [ content, setContent ] = useState("");
    const [ formError, setFormError ] = useState(null)

    useEffect(() => {
        apiFetch(`/posts/${id}`)
          .then(setPost)
          .catch((err) => setError(err.message))
        apiFetch(`/posts/${id}/comments`)
          .then(setComments)
          .catch((err) => setError(err.message))
    },[id]);

    async function handleSubmit(e){
        e.preventDefault();
        setFormError(null);
        try {
          const comment = await apiFetch(`/posts/${id}/comments`, {
            method: "POST",
            body: JSON.stringify({ content }),
          });
          setComments([
            ...comments,
           {...comment, author: {username: user.username}}
          ]);
          setContent("");
        } catch(err){
            setFormError(err.message);
        }
    }

    if(error) return <p className='error'>{error}</p>;
    if(!post) return <p>Loading...</p>;

    return(
        <article>
            <h1>{post.title}</h1>
            <p className='meta'>
                by {post.author.username} on {new Date(post.createdAt).toLocaleDateString()}
            </p>
            <div className="content" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(post.content) }} />

            <h2>Comments {comments.length}</h2>
            { comments.length === 0 && <p>No comments yet.</p>}

             <ul className="comments">
               {comments.map((comment) => (
                 <li key={comment.id}>
                   <p>{comment.content}</p>
                   <p className="meta">
                     {comment.author.username}, {new Date(comment.createdAt).toLocaleDateString()}
                  </p>
                 </li>
                ))}
             </ul>

             {user ? (
               <form onSubmit={handleSubmit}>

                 {formError && <p className='error'>{formError}</p>}
                 <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder='write a comment'
                    required
                 />
                 <button type='submit'>Post comment</button>
            
               </form>
             ) : (
              <p>
                <Link to='/login'>Log in</Link> to comment
              </p>
             )
            }
        </article>
    );
}
