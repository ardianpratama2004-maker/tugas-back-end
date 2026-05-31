const db = require("../config/db");

// GET semua produk
exports.getProducts = (req, res) => {
    db.query("SELECT * FROM products", (err, results) => {
        if (err) return res.status(500).json(err);

        res.json(results);
    });
};

// POST produk baru
exports.createProduct = (req, res) => {
    const { name, price, stock, category } = req.body;

    const sql =
        "INSERT INTO products (name, price, stock, category) VALUES (?, ?, ?, ?)";

    db.query(
        sql,
        [name, price, stock, category],
        (err, result) => {
            if (err) return res.status(500).json(err);

            res.status(201).json({
                message: "Produk berhasil ditambahkan"
            });
        }
    );
};

// PUT update harga dan stok
exports.updateProduct = (req, res) => {
    const id = req.params.id;
    const { price, stock } = req.body;

    const sql =
        "UPDATE products SET price = ?, stock = ? WHERE id = ?";

    db.query(sql, [price, stock, id], (err, result) => {
        if (err) return res.status(500).json(err);

        res.json({
            message: "Produk berhasil diupdate"
        });
    });
};

// DELETE produk
exports.deleteProduct = (req, res) => {
    const id = req.params.id;

    db.query(
        "DELETE FROM products WHERE id = ?",
        [id],
        (err, result) => {
            if (err) return res.status(500).json(err);

            res.json({
                message: "Produk berhasil dihapus"
            });
        }
    );
};