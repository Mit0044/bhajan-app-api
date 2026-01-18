import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const login = async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            message: 'Username and password are required',
        });
    }

    const user = await User.findOne({ username, isActive: true });

    if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }

    /* ------------------------------------
       SUPERADMIN LOGIN (PASSWORD IGNORED)
    ------------------------------------ */
    if (user.role === 'superadmin') {
        // 🔒 password is REQUIRED but NOT validated
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        return res.json({
            token,
            user: {
                id: user._id,
                username: user.username,
                role: user.role,
            },
        });
    }

    /* ------------------------------------
       ADMIN / USER LOGIN (PASSWORD CHECK)
    ------------------------------------ */
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
    );

    return res.json({
        token,
        user: {
            id: user._id,
            username: user.username,
            role: user.role,
        },
    });
};
