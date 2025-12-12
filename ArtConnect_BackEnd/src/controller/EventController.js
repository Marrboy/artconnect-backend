const { Event } = require('../models');

const getAllEvents = async (req, res) => {
    try {
        const events = await Event.findAll({ order: [['createdAt', 'DESC']] });
        res.json(events);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const createEvent = async (req, res) => {
    try {
        const { title, date, location, price, description } = req.body;
        
        // Logika upload gambar event (jika ada fitur upload poster di masa depan)
        // const imageUrl = req.file ? ... : ...
        
        const event = await Event.create({
            title, date, location, price, description,
            imageUrl: 'https://placehold.co/600x400/5a67d8/fff?text=Event', // Default Placeholder
            organizerName: req.user.name,
            UserId: req.user.id
        });
        res.status(201).json(event);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const payEvent = async (req, res) => {
    // Simulasi logika pembayaran
    res.json({ message: 'Pembayaran berhasil', ticketId: Date.now() });
};

module.exports = { getAllEvents, createEvent, payEvent };