const { DataTypes } = require('sequelize');
const sequelize = require('./config/db.js');

// --- 1. MODEL USER ---
const User = sequelize.define('User', {
    name: { 
        type: DataTypes.STRING, 
        allowNull: false 
    },
    email: { 
        type: DataTypes.STRING, 
        unique: true, 
        allowNull: false,
        validate: { isEmail: true }
    },
    password: { 
        type: DataTypes.STRING, 
        allowNull: true // Boleh NULL jika login pakai Google
    },
    googleId: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: true // Khusus untuk user Google
    },
    authProvider: {
        type: DataTypes.STRING,
        defaultValue: 'local' // 'local' atau 'google'
    },
    bio: { type: DataTypes.TEXT },
    avatar: { type: DataTypes.STRING, defaultValue: 'https://ui-avatars.com/api/?name=User&background=random' }
});

// --- 2. MODEL ARTWORK ---
const Artwork = sequelize.define('Artwork', {
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    imageUrl: { type: DataTypes.STRING, allowNull: false },
    category: { type: DataTypes.STRING },
    likes: { type: DataTypes.INTEGER, defaultValue: 0 }
});

// --- 3. MODEL EVENT ---
const Event = sequelize.define('Event', {
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    date: { type: DataTypes.STRING },
    location: { type: DataTypes.STRING },
    imageUrl: { type: DataTypes.STRING },
    price: { type: DataTypes.INTEGER, defaultValue: 0 },
    organizerName: { type: DataTypes.STRING }
});

// --- 4. RELASI ---
User.hasMany(Artwork);
Artwork.belongsTo(User);

User.hasMany(Event);
Event.belongsTo(User);

// Sinkronisasi Database (Hanya dijalankan saat server start, dipanggil di server.js atau di sini)
const syncDatabase = async () => {
    try {
        await sequelize.sync({ alter: true });
        console.log("✅ Database Terhubung & Sinkron");
    } catch (error) {
        console.error("❌ Gagal sinkronisasi database:", error);
    }
};

module.exports = { sequelize, User, Artwork, Event, syncDatabase };