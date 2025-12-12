CREATE TABLE "Users" (
    "id" SERIAL PRIMARY KEY,
    "name" VARCHAR(255) NOT NULL,
    "email" VARCHAR(255) NOT NULL UNIQUE,
    "password" VARCHAR(255), -- Bisa NULL jika login via Google
    "googleId" VARCHAR(255) UNIQUE, -- ID unik dari Google
    "authProvider" VARCHAR(50) DEFAULT 'local', -- 'local' atau 'google'
    "bio" TEXT,
    "avatar" VARCHAR(255) DEFAULT 'https://ui-avatars.com/api/?name=User&background=random',
    "createdAt" TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 2. TABEL ARTWORKS (KARYA)
-- Menyimpan data karya seni yang diupload user
CREATE TABLE "Artworks" (
    "id" SERIAL PRIMARY KEY,
    "title" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "imageUrl" VARCHAR(255) NOT NULL,
    "category" VARCHAR(100),
    "likes" INTEGER DEFAULT 0,
    "UserId" INTEGER REFERENCES "Users"("id") ON DELETE SET NULL ON UPDATE CASCADE, -- Relasi ke User
    "createdAt" TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 3. TABEL EVENTS (PAMERAN)
-- Menyimpan data event pameran
CREATE TABLE "Events" (
    "id" SERIAL PRIMARY KEY,
    "title" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "date" VARCHAR(255), -- Disimpan string untuk fleksibilitas format frontend, bisa diubah ke DATE
    "location" VARCHAR(255),
    "imageUrl" VARCHAR(255),
    "price" INTEGER DEFAULT 0,
    "organizerName" VARCHAR(255),
    "UserId" INTEGER REFERENCES "Users"("id") ON DELETE SET NULL ON UPDATE CASCADE, -- Relasi ke User (Organizer)
    "createdAt" TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- INDEXING (Opsional tapi disarankan untuk performa)
CREATE INDEX idx_artworks_userid ON "Artworks"("UserId");
CREATE INDEX idx_events_userid ON "Events"("UserId");