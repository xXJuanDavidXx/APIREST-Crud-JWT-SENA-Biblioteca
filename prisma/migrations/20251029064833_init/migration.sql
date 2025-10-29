-- CreateTable
CREATE TABLE "Libros" (
    "id_libro" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "titulo" TEXT,
    "autor" TEXT,
    "ano_publicacion" INTEGER,
    "en_stock" BOOLEAN
);

-- CreateTable
CREATE TABLE "usuarios" (
    "id_usuario" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT,
    "contrasena" TEXT,
    "rol" TEXT DEFAULT 'user'
);
