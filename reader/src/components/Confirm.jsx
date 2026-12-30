export default function Confirm({ question, keepLabel, yesLabel, onKeep, onYes }) {
    function handleKeyDown(e) {
        if( e.key === "Escape") {
            onKeep();
        }
    }

    return (
        <div className="confirm" onKeyDown={handleKeyDown}>
            <span>{question}</span>
            <button type="button" onClick={onKeep} autoFocus>{keepLabel}</button>
            <button type="button"  className="confirm-yes" onClick={onYes}>{yesLabel}</button>
        </div>
    );
}