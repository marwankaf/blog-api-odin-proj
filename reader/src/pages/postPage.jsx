import { useState, useEffect } from 'react';
import { Link, useParams, useOutletContext } from 'react-router';
import DOMPurify from "dompurify";
import { apiFetch } from '../api.js';
import Avatar from '../components/Avatar.jsx';
import Comment from '../components/Comment.jsx';
import { SendIcon } from '../components/Icons.jsx';
import { formatDate } from '../text.js';

export default function PostPage(){
    const { id } = useParams();
    const { user } = useOutletContext();
    const [ post, setPost ] = useState(null);
    const [ comments, setComments ] = useState([]);
    const [ error, setError ] = useState(null);
    const [ content, setContent ] = useState("");
    const [ formError, setFormError ] = useState(null);
    const [ typing, setTyping ] = useState(false);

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
        if(content.trim() === "") return;
        setFormError(null);
        try {
          const comment = await apiFetch(`/posts/${id}/comments`, {
            method: "POST",
            body: JSON.stringify({ content }),
          });
          setComments((list) => [...list, comment]);
          setContent("");
        } catch(err){
            setFormError(err.message);
        }
    } 

     function handleKeyDown(e) {
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        e.target.form.requestSubmit();
      } else if (e.key === "Escape") {
        e.target.blur();
      }
    }

    function handleBlur(e) {
      if (!e.currentTarget.contains(e.relatedTarget)) {
        setTyping(false);
      }
    }

    function replaceComment(updated) {
      setComments((list) => list.map((c) => (c.id === updated.id ? updated : c)));
    }

    function removeComment(commentId) {
      setComments((list) => list.filter((c) => c.id !== commentId));
    }

    if(error) return <p className='error'>{error}</p>;
    if(!post) return <p>Loading...</p>;

    const showPost = typing && content.trim() !== "";

    return (
      <article>
        <h1>{post.title}</h1>
        <div className='byline'>
          <Avatar url={post.author.avatarUrl} size={52} />
          <div>
            <p className='byline-name'>{post.author.username}</p>
            <p className='byline-date'>{formatDate(post.createdAt)}</p>
          </div>
        </div>
        <div className="content" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(post.content) }} />

        <section className="comments-section">
          <h2 className="comments-title">Comments · {comments.length}</h2>

          {comments.length === 0 ? (
            <p className="muted no-comments">No comments yet. Be the first to write one.</p>
          ) : (
            <ul className="comments">
              {comments.map((comment) => (
                <Comment
                  key={comment.id}
                  comment={comment}
                  postId={id}
                  isOwn={user?.id === comment.authorId}
                  isPostAuthor={comment.authorId === post.authorId}
                  onSaved={replaceComment}
                  onDeleted={removeComment}
                />
              ))}
            </ul>
          )}

          {user ? (
            <form className="comment-form" onSubmit={handleSubmit} onFocus={() => setTyping(true)} onBlur={handleBlur}>
              <Avatar url={user.avatarUrl} size={36} />
              <div className="comment-form-main">
                <textarea
                  className="comment-input"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Write a comment"
                  aria-label="Write a comment"
                />
                {formError && <p className="error">{formError}</p>}
                <div className="post-row">
                  <button
                    type="submit"
                    className={showPost ? "send-button" : "send-button hidden"}
                    onMouseDown={(e) => e.preventDefault()}
                    title="Post (Ctrl+Enter)"
                  >
                    Post
                    <SendIcon />
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <p className="muted">
              <Link to="/login" className="login-link">Log in</Link> to write a comment.
            </p>
          )}
        </section>
      </article>
    );
}
