const express = require('express');
const router = express.Router();

// --- IMPORT CONTROLLERS ---
const authController = require('../controllers/AuthController');
const artworkController = require('../controllers/ArtworkController');
const eventController = require('../controllers/EventController');
const userController = require('../controllers/UserController');

// --- IMPORT MIDDLEWARE ---
const { authenticateToken } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// ==============================
// 1. AUTHENTICATION ROUTES
// ==============================
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);
router.post('/auth/google', authController.googleLogin);

// ==============================
// 2. ARTWORK ROUTES
// ==============================
// Public: Lihat semua karya & detail karya
router.get('/artworks', artworkController.getAllArtworks);
router.get('/artworks/:id', artworkController.getArtworkById);

// Protected: Upload karya (Butuh Login + Upload Gambar)
router.post('/artworks', authenticateToken, upload.single('image'), artworkController.createArtwork);

// ==============================
// 3. EVENT ROUTES
// ==============================
// Public: Lihat event
router.get('/events', eventController.getAllEvents);

// Protected: Buat event & Bayar tiket
router.post('/events', authenticateToken, eventController.createEvent);
router.post('/events/:id/pay', authenticateToken, eventController.payEvent);

// ==============================
// 4. USER PROFILE ROUTES
// ==============================
router.get('/users/:username', userController.getUserProfile);

module.exports = router;