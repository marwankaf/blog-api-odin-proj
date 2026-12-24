import { useState, useEffect } from 'react';
import { Link, useOutletContext } from 'react-router';
import { apiFetch } from '../api.js';

export default function MyPosts() {
    const { user } = useOutletContext();
    const [ posts, setPosts ] = useState([]);
    const [ loading, setLoading ] = useState(true);
    const [ error, setError ] = useState(null);

    useEffect(() => {
        if(!user) return; 
        apiFetch('/posts')
          .then((data) => setPosts(data.filter((post) => post.authorId === user.id)))
          .catch((err) => setError(err.message))
          .finally(() => setLoading(false));
    }, [user]);

    async function togglePublished(post){
        setError(null);
        try {
            const updated = await apiFetch(`/posts/${post.id}`, {
                method: "PUT",
                body: JSON.stringify({ published: !post.published})
            })
            setPosts(posts.map((p) => (p.id === post.id ? updated : p)));
        } catch(err) {
            setError(err.message);
        }
    }

    async function deletePost(post) {
        if(!window.confirm(`Delete "${post.title}" and all its comments?`)){
            return;
        }
        setError(null)
        try{
           await apiFetch(`/posts/${post.id}`, { method: "DELETE"});
            setPosts(posts.filter((p) => p.id !== post.id));
        } catch(err) {
            setError(err.message);
        }     
    }

    if(!user) return <p><Link to="/login">Log in</Link> to see your posts.</p>
    if(loading) return <p>Loading...</p>

    return (
        <>
          <h1>My posts</h1>
          {error && <p className='error'>{error}</p>}
          {posts.length === 0 && <p>You have no posts yet.</p>}

          <ul className='post-list'>
            {posts.map((post) => (
                <li key={post.id}>

                    <Link to={`/posts/${post.id}`}>
                      <h2>{post.title}</h2>
                    </Link>
                    <p className='meta'>
                        <span className={post.published ? "published badge" : "badge"}>
                            {post.published ? "Published" : "Draft"}
                        </span>
                        Written {new Date(post.createdAt).toLocaleDateString()}
                    </p>

                    <div className='actions'>
                        <button onClick={() => togglePublished(post)}>
                            {post.published ? "Unpublish" : "Publish"}
                        </button>
                        <Link to={`/posts/${post.id}/edit`}>Edit</Link>
                        <button className='danger' onClick={() => deletePost(post)}>Delete</button>
                    </div>

                </li>
            ))}
          </ul>
        </>
    )
}