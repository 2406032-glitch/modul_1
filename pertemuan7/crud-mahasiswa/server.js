
const express = require("express");
const mysql = require("mysql2");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Mengakses folder public berdasarkan lokasi server.js
app.use(express.static(path.join(__dirname, "public")));

// Konfigurasi koneksi database MySQL Laragon
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "db_kampus",
    port: 3306
});

// Menghubungkan aplikasi dengan database
db.connect((err) => {
    if (err) {
        console.error("Koneksi database gagal:", err.message);
        return;
    }

    console.log("Terhubung ke database MySQL!");
});

// =====================================
// GET: Menampilkan seluruh data mahasiswa
// =====================================
app.get("/api/mahasiswa", (req, res) => {
    const sql = "SELECT * FROM mahasiswa ORDER BY id DESC";

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.json(results);
    });
});

// =====================================
// POST: Menambahkan data mahasiswa
// =====================================
app.post("/api/mahasiswa", (req, res) => {
    const { nim, nama, jurusan, email } = req.body;

    const sql = `
        INSERT INTO mahasiswa (nim, nama, jurusan, email)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [nim, nama, jurusan, email], (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.json({
            success: true,
            message: "Data mahasiswa berhasil ditambahkan!"
        });
    });
});

// =====================================
// PUT: Memperbarui data mahasiswa
// =====================================
app.put("/api/mahasiswa/:id", (req, res) => {
    const { id } = req.params;
    const { nim, nama, jurusan, email } = req.body;

    const sql = `
        UPDATE mahasiswa
        SET nim = ?, nama = ?, jurusan = ?, email = ?
        WHERE id = ?
    `;

    db.query(sql, [nim, nama, jurusan, email, id], (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.json({
            success: true,
            message: "Data mahasiswa berhasil diperbarui!"
        });
    });
});

// =====================================
// DELETE: Menghapus data mahasiswa
// =====================================
app.delete("/api/mahasiswa/:id", (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM mahasiswa WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.json({
            success: true,
            message: "Data mahasiswa berhasil dihapus!"
        });
    });
});

// =====================================
// Menjalankan server
// =====================================
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
