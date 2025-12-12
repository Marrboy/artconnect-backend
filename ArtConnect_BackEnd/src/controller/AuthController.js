const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { JWT_SECRET } = require('../middleware/authMiddleware');

const register = async (req, res) => {
    try {
        const { name, email, password, confirmPassword } = req.body;

        if (password !== confirmPassword) {
            return res.status(400).json({ message: 'Password dan Konfirmasi Password tidak cocok.' });
        }

        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ message: 'Email sudah terdaftar.' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({ 
            name, email, password: hashedPassword, authProvider: 'local'
        });

        res.status(201).json({ message: 'Registrasi berhasil', userId: user.id });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ where: { email } });

        if (!user) return res.status(401).json({ message: 'Email tidak ditemukan.' });
        
        if (user.authProvider === 'google') {
            return res.status(400).json({ message: 'Email ini terdaftar via Google. Silakan login dengan Google.' });
        }

        if (!await bcrypt.compare(password, user.password)) {
            return res.status(401).json({ message: 'Password salah.' });
        }

        const token = jwt.sign({ id: user.id, name: user.name, email: user.email }, JWT_SECRET);
        res.json({ token, user: { name: user.name, email: user.email, avatar: user.avatar, bio: user.bio } });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const googleLogin = async (req, res) => {
    try {
        const { email, name, googleId, avatar } = req.body;
        let user = await User.findOne({ where: { email } });

        if (user) {
            if (!user.googleId) {
                user.googleId = googleId;
                user.authProvider = 'google';
                await user.save();
            }
        } else {
            user = await User.create({
                name, email, googleId, authProvider: 'google',
                avatar: avatar || `https://ui-avatars.com/api/?name=${name}`,
                password: null
            });
        }

        const token = jwt.sign({ id: user.id, name: user.name, email: user.email }, JWT_SECRET);
        res.json({ token, user: { name: user.name, email: user.email, avatar: user.avatar, bio: user.bio } });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = { register, login, googleLogin };