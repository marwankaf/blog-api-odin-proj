const API_URL = import.meta.env.VITE_API_URL;

export async function apiFetch(path, options = {}){
    const headers = {};
    const token = localStorage.getItem("token");

    if(!(options.body instanceof FormData)){
        headers["content-type"] = "application/json"
    }
    if(token){
        headers.authorization = `Bearer ${token}`;
    }

    const res = await fetch(API_URL + path, { ...options, headers });

    if(res.status === 204){
        return null;
    }
    const data = await res.json()
    if(!res.ok){
        const messages = data.errors || [ data.message ];
        const error = new Error(messages.join(" "));
        error.messages = messages
        throw error
    }

    return data;
}

