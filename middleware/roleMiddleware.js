export const admin = (req, res, next) => {
    if (req.user.role !== "admin") {
        return res.status(400).json({
            status: "false",
            message: "Access denied"
        })
    }
    next();
}