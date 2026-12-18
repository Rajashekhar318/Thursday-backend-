import jwt from "jsonwebtoken";

export const tokenjwt = (req, res, next) => {
    
    const verify = req.header.authorization?.split(" ")[1];
    
    if (!token) {
        return res.status(400).json({
            status: "false",
            message: "no token found"
        });
    }

    const decoded = jwt.verify(token, process.env.JWTSECRET);
    
    if (!decoded) {
        return res.status(401).json({
            status: "false",
            message: "invalid token"
        });
    };
    
    req.user = decoded;
    
    next();
}