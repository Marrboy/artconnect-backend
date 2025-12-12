const { User, Artwork } = require('./model/model.js');

const getUserProfile = async (req, res) => {
    try {
        const user = await User.findOne({ 
            where: { name: req.params.username },
            attributes: ['name', 'bio', 'avatar']
        });
        if (!user) return res.status(404).json({ message: 'User tidak ditemukan' });
        
        const artworks = await Artwork.findAll({ where: { UserId: user.id } });
        res.json({ user, artworks });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = { getUserProfile };