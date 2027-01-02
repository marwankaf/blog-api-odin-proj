import { useState, useEffect, useRef } from 'react';
import { apiFetch } from '../api.js';
import { formatDate } from '../text.js';
import Avatar from './Avatar.jsx';
import Confirm from './Confirm.jsx';
import { PencilIcon, TrashIcon } from './Icons.jsx';

export default function Comment({ comment, postId, isOwn, isPostAuthor, onSaved, onDeleted }) {
    const [ editing, setEditing ] = useState(false);
    const [ text, setText ] = useState("");
    const [ asking, setAsking ] = useState(null);
    const [ error, setError ] = useState(null);
    const boxRef = useRef(null);
    const textareaRef = useRef(null);

    const url = `/posts/${postId}/comments/${comment.id}`;
    const changed = text.trim() !== comment.content.trim();

    useEffect(() => {
        if(!editing) return;
        const textarea = textareaRef.current;
        textarea.focus();
        textarea.setSelectionRange(textarea.value.length, textarea.value.length);
    }, [editing]);

    useEffect(() => {
        if(!editing) return 

        function handleMouseDown(e) {
            if(boxRef.current.contains(e.target)) return;
            if(changed) {
                e.preventDefault();
                setAsking("discard")
            } else {
                setEditing(false);
            }
        }

        document.addEventListener("mousedown", handleMouseDown);
        return () => document.removeEventListener("mousedown", handleMouseDown);
    }, [editing, changed]);

    function startEditing() {
        setText(comment.content);
        setError(null);
        setEditing(true);
    }

    function stopEditing() {
        setEditing(false);
        setAsking(null);
        setError(null);
    }

    function keepEditing() {
        setAsking(null);
        textareaRef.current.focus();
    }

    async function save() {
        if(text.trim() === "") {
            setError("A comment can't be empty");
            return;
        }
        if(!changed) {
            stopEditing();
            return;
        }
        try {
            const updated = await apiFetch(url, {
                method: "PUT",
                body: JSON.stringify({ content: text }),
            });
            onSaved(updated)
            stopEditing();
        } catch(err) {
            setError(err.message);
        }
    }

    async function remove() {
        try{
            await apiFetch(url, { method: "DELETE"});
            onDeleted(comment.id);
        } catch (err) {
            setError(err.message);
            setAsking(null);
        }
    }

    function handleKeyDown(e) {
        if(e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
            e.preventDefault();
            save();
        } else if(e.key === "Escape") {
            e.preventDefault();
            if(changed){
                setAsking("discard");
            } else {
                stopEditing();
            }
        }
    }

     return (
        <li className="comment" ref={boxRef}>
        <Avatar url={comment.author.avatarUrl} size={36} />
        <div className="comment-body">
            <p className="comment-meta">
            <span className="comment-name">{comment.author.username}</span>
            {isPostAuthor && <span className="author-badge">Author</span>}
            <span className="comment-date"> · {formatDate(comment.createdAt)}{comment.editedAt && " · edited"}</span>
            </p>

            {editing ? (
            <>
                <textarea
                ref={textareaRef}
                className="comment-input"
                value={text}
                onChange={(e) => {
                    setText(e.target.value);
                    setError(null);
                }}
                onKeyDown={handleKeyDown}
                aria-label="Edit your comment"
                />
                {asking === "discard" ? (
                <Confirm
                    question="Discard your changes?"
                    keepLabel="Keep editing"
                    yesLabel="Discard"
                    onKeep={keepEditing}
                    onYes={stopEditing}
                />
                ) : (
                <div className="edit-bar">
                    <span className="hint">Editing · Esc to cancel</span>
                    <button type="button" className="send-button" onClick={save} title="Save (Ctrl+Enter)">Save</button>
                </div>
                )}
            </>
            ) : (
            <p className="comment-text">{comment.content}</p>
            )}

            {error && <p className="error">{error}</p>}

            {isOwn && !editing && (
            asking === "delete" ? (
                <Confirm
                question="Delete this comment?"
                keepLabel="Keep"
                yesLabel="Delete"
                onKeep={() => setAsking(null)}
                onYes={remove}
                />
            ) : (
                <div className="comment-actions">
                <button type="button" className="ghost-button" onClick={startEditing}>
                    <PencilIcon />
                    Edit
                </button>
                <button type="button" className="ghost-button" onClick={() => setAsking("delete")}>
                    <TrashIcon />
                    Delete
                </button>
                </div>
            )
            )}
        </div>
        </li>
    );
}
