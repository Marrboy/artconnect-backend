// ... import middleware ...
const authController = require('./controllers/AuthController');
const artworkController = require('./controllers/ArtworkController');
const eventController = require('./controllers/EventController');
const userController = require('./controllers/UserController');

// Routes
app.post('/api/auth/register', authController.register);
app.post('/api/auth/login', authController.login);
app.post('/api/artworks', authenticateToken, upload.single('image'), artworkController.createArtwork);
// ... dan seterusnya