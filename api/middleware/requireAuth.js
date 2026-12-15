import jwt from 'jsonwebtoken';

export function requireAuth(req, res, next){

    const header = req.headers.authorization;
    if(!header || !header.startsWith("Bearer ")){
       return res.status(401).json({ message: "You need to log in"});
    }
    
    const token = header.split(" ")[1];
    try{
        req.user = jwt.verify(token, process.env.JWT_SECRET);
        next()
    } catch {
       return res.status(401).json({ message: "Your login is invalid or expired"});
    }
}

export function requireAuthor(req, res, next){
    if(req.user.role !== "AUTHOR"){
       return res.status(403).json({ message: "Only authors can create, edit or delete posts" });
    }
    next()
}

export function optionalAuth(req, res, next){
    const header = req.headers.authorization;
    if( header && header.startsWith("Bearer ")){
        try{
            req.user = jwt.verify(header.split(" ")[1], process.env.JWT_SECRET);
        } catch{}
    }
    next();
}

