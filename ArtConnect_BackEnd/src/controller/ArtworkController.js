const { Artwork, User } = require('../models');

// Mengambil semua karya
const getAllArtworks = async (req, res) => {
    try {
        const artworks = await Artwork.findAll({ 
            include: { model: User, attributes: ['name', 'avatar'] },
            order: [['createdAt', 'DESC']]
        });
        res.json(artworks);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Upload karya baru (Menggunakan req.file dari middleware upload)
const createArtwork = async (req, res) => {
    try {
        const { title, description, category } = req.body;
        
        // Membentuk URL gambar berdasarkan file yang diupload
        const imageUrl = req.file 
            ? `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}` 
            : '';
        
        const artwork = await Artwork.create({
            title, 
            description, 
            category, 
            imageUrl, 
            UserId: req.user.id
        });
        res.status(201).json(artwork);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Detail karya berdasarkan ID
const getArtworkById = async (req, res) => {
    try {
        const art = await Artwork.findByPk(req.params.id, { include: User });
        if (!art) return res.status(404).json({ message: 'Karya tidak ditemukan' });
        res.json(art);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = { getAllArtworks, createArtwork, getArtworkById };