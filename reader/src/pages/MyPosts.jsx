import { useState, useEffect } from 'react';
import { Link, useOutletContext } from 'react-router';
import { apiFetch } from '../api.js';
import { toPlainText, formatDate } from '../text.js';
import ProfileHeader from '../components/ProfileHeader.jsx';

export default function MyPosts() {
    const { user, setUser } = useOutletContext();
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
          <ProfileHeader user={user} setUser={setUser} postCount={posts.length} />
          {error && <p className='error'>{error}</p>}
          {posts.length === 0 && <p>You have no posts yet.</p>}

          <ul className='cards'>
            {posts.map((post) => (
                <li key={post.id} className='card'>

                    <Link to={`/posts/${post.id}`} className='card-link'>
                      <h2 className='card-title'>{post.title}</h2>
                      <p className='meta'>
                         <span className={post.published ? "published badge" : "badge"}>
                             {post.published ? "Published" : "Draft"}
                         </span>
                         {formatDate(post.createdAt)}           
                      </p>
                      <p className='preview'>{toPlainText(post.content)}</p>
                    </Link>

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