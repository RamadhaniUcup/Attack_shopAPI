import db from '../config/db.js';

// 1. GET Products
export const getProducts = (req, res) => {
  const sql = `
    SELECT 
      p.PRODUCT_ID, 
      p.PRODUCT_NAME, 
      p.PRICE, 
      p.STOCK, 
      p.CREATED_AT, 
      c.CATEGORY AS CATEGORY_NAME
    FROM products p
    JOIN product_categories c 
      ON p.CATEGORY_ID = c.CATEGORY_ID
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

// 2. CREATE Product
export const createProduct = (req, res) => {
  const { 
    PRODUCT_NAME, 
    PRICE, 
    CATEGORY_ID, 
    STOCK, 
    CREATED_BY 
  } = req.body;

  const sql = `
    INSERT INTO products 
    (PRODUCT_NAME, PRICE, CATEGORY_ID, STOCK, CREATED_AT, CREATED_BY) 
    VALUES (?, ?, ?, ?, NOW(), ?)
  `;

  db.query(
    sql, 
    [PRODUCT_NAME, PRICE, CATEGORY_ID, STOCK, CREATED_BY], 
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.status(201).json({ 
        message: "Product berhasil ditambahkan",
        id: result.insertId 
      });
    }
  );
};


// DELETE product berdasarkan ID dari URL
export const deleteProduct = (req, res) => {
  const { id } = req.params; // Mengambil ID dari URL /products/:id

  const sql = "DELETE FROM products WHERE PRODUCT_ID = ?";

  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product ID tidak ditemukan" });
    }

    res.json({ 
      message: "Product berhasil dihapus",
      PRODUCT_ID: id 
    });
  });
};
