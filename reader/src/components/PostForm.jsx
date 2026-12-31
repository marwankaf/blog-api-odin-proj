import { useState, useRef } from 'react';
import { useBlocker, useLocation, useNavigate } from 'react-router';
import { toPlainText } from '../text.js';
import Confirm from './Confirm.jsx';
import TextEditor from './TextEditor.jsx';

export default function PostForm({ startTitle="", startContent="", saveLabel, onSave}) {
    const navigate = useNavigate();
    const location = useLocation();
    const [ title, setTitle ] = useState(startTitle);
    const [ content, setContent ] = useState(startContent);
    const [ loadedContent, setLoadedContent ] = useState(startContent);
    const [ error, setError ] = useState(null);
    const saved = useRef(false);

    const changed = title !== startTitle || content !== loadedContent;

    const blocker = useBlocker(({ currentLocation, nextLocation}) => 
        changed && !saved.current && currentLocation.pathname !== nextLocation.pathname
    )

    function handleReady(html) {
        setLoadedContent(html);
        setContent(html)
    }

    function goBack() {
        if(location.key === "default") return navigate('/');
        navigate(-1);
    }

    async function handleSubmit(e) {
        e.preventDefault();
        if(title.trim() === "" || toPlainText(content) === "") {
            setError("Your post needs a title and some text.");
            return;
        }
        setError(null)
        try {
            await onSave(title, content);
            saved.current = true ;
            navigate('/my-posts');
        } catch(err) {
            setError(err.message);
        }
    }

    return (
        <form className='post-form' onSubmit={handleSubmit}>
            <div className='back-row'>
                {blocker.state === "blocked" ? (
                    <Confirm 
                      question="Discard your changes?"
                      keepLabel="Keep editing"
                      yesLabel="Discard"
                      onKeep={blocker.reset}
                      onYes={blocker.proceed}
                    />
                ) : (
                    <button type='button' className='back-button' onClick={goBack}>
                        <span className='arrow'>←</span> Back
                    </button>
                )}
            </div>

            <input
              className='title-input'
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder='Title'
              aria-label='Title'
              autoComplete='off'
            />  

            <p className={content === "" ? "editor-hint" : "editor-hint hidden"}>
                Select text to format it. On an empty line, pick a list or heading.
            </p>

            <TextEditor value={content} onChange={setContent} onReady={handleReady} />

            {error && <p className='error'>{error}</p>}
            <div className='save-row'>
                <button type='submit' className='save-button'>{saveLabel}</button>
            </div>
        </form>
    );
}
