export default function Avatar({ url, size = 26}) {
    if(url){
        return <img className="avatar" src={url} alt="" style={{ width: size, height: size }} />;
    }
    
    return (
        <span className="avatar" style={{ width: size, height: size}} aria-hidden="true">
            <svg viewBox="0 0 24 24" width={size * 0.85} height={size * 0.85}>
                <circle cx="12" cy="9" r="4.2" />
                <path d="M3.5 23c0-4.7 3.8-8 8.5-8s8.5 3.3 8.5 8z" />
            </svg>
        </span>
    );
}