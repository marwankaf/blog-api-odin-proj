import { useEffect, useState } from 'react';
import { Link, useOutletContext } from 'react-router';
import { apiFetch } from '../api';

export default function PostList(){
    const { user } = useOutletContext()
    const [ posts, setPosts ] = useState([]);
    const [ loading, setLoading ] = useState(true);
    const [ error, setError] = useState(null);

    useEffect(() => {
        apiFetch('/posts')
          .then(setPosts)
          .catch((err) => setError(err.message))
          .finally(() => setLoading(false));
    },[]);

    async function togglePublished(post){
        setError(null);
        try {
            const updated = await apiFetch(`/posts/${post.id}`,{
                method: "PUT",
                body: JSON.stringify({ published: !post.published })
            });
            setPosts(posts.map((p) => (p.id === post.id ? {...p, ...updated} : p)));
        } catch(err){
            setError(err.message);
        }
    }

    async function deletePost(post){
        if(!window.confirm(`Delete "${post.title}" and all its comments?`)){
            return;
        }
        setError(null)
        try {
            await apiFetch(`/posts/${post.id}`,{ method: "DELETE"});
            setPosts(posts.filter(p => p.id !== post.id));
        } catch(err){
            setError(err.message);
        }
    }

    if(loading) return <p>Loading...</p>

    return (
        <>
          <h1>All posts</h1>
          {error && <p className='error'>{error}</p>}
          {posts.length === 0 && <p>No posts yet.</p>}

          <ul className='post-list'>
            {posts.map((post) => {
                const isMine = post.authorId === user.id;
                return (
                    <li key={post.id}>
                        <h2>{post.title}</h2>
                        <p className='meta'>
                            <span className={post.published ? "badge published" : "badge"}>
                                {post.published ? "Published" : "Draft"}
                            </span>
                            By {post.author.username} on {new Date(post.createdAt).toLocaleDateString()}
                        </p>
                        <div className='actions'>
                            {(isMine || post.published) && (
                                <button onClick={() => togglePublished(post)}>
                                    {post.published ? "Unpublish" : "Publish"}
                                </button>
                            )}
                            {isMine && <Link to={`/posts/${post.id}/edit`}>Edit</Link>}
                            <Link to={`/posts/${post.id}/comments`}>Comments</Link>
                            <button className='danger' onClick={() => deletePost(post)}>Delete</button>
                        </div>
                    </li>
                );
            })}
          </ul>
        </>
    )
    
}
