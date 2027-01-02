import { useState, useEffect } from "react";
import { Link } from "react-router";
import { apiFetch } from "../api.js";
import Avatar from "../components/Avatar.jsx";
import { toPlainText, readingTime, formatDate } from '../text.js';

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
      <>
        <h1 className="page-label">Latest posts</h1>
        <ul className="cards">
            {posts.map((post) => (
              <li key={post.id}>
                  <Link to={`/posts/${post.id}`} className="card">
                    <h2 className="card-title">{post.title}</h2> 
                    <p className="meta">
                      <Avatar url={post.author.avatarUrl}/>
                      {post.author.username} · {formatDate(post.createdAt)} · {readingTime(post.content)}
                    </p>
                    <p className="preview">{toPlainText(post.content)}</p>
                  </Link>
              </li>
            ))}
        </ul>
      </>
    );
}

