import jwt from "jsonwebtoken";

export const tokenjwt = (req, res, next) => {

    const token = req.headers.authorization?.split(" ")[1];

    console.log(token)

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