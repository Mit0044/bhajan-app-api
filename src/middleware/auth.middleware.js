import jwt from 'jsonwebtoken';

export const auth = (roles = []) => (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) return res.sendStatus(401);

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (roles.length && !roles.includes(decoded.role)) {
            return res.sendStatus(403);
        }

        req.user = decoded;
        next();
    } catch (err) {
        return res.sendStatus(401);
    }
};
