import { useState, useEffect } from "react";
import { Link } from "react-router";
import { apiFetch } from "../api.js";

export default function PostList() {
    const [ posts, setPosts ] = useState([]);
    const [ loading, setLoading ] = useState(true);
    const [ error, setError ] = useState(null);
    
    useEffect(() => {
      apiFetch('/posts')
        .then((data) => setPosts(data.filter(post => post.published)))
        .catch((err) => setError(err.message))
        .finally( () => setLoading(false) );
    },[]);

    if(loading) return <p>Loading...</p>;
    if(error) return <p className="error">{error}</p>;
    if(posts.length === 0) return <p>No posts yet.</p>;

    return(
       <ul className="post-list">
          {posts.map((post) => (
            <li key={post.id}>
                <Link to={`/posts/${post.id}`}>
                  <h2>{post.title}</h2>
                </Link>
                <p className="meta">
                    by {post.author.username} on {new Date(post.createdAt).toLocaleDateString()}
                </p>
            </li>
          ))}
       </ul>
    );
}

