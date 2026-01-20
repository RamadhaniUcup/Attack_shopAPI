import db from "../config/db.js";

// GET semua orders
export const getorders = (req, res) => {
  const sql = "SELECT * FROM orders";

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

// GET order by ID
export const getordersByID = (req, res) => {
  const { id } = req.params;
  const sql = "SELECT * FROM orders WHERE ORDER_ID = ?";

  db.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json(err);
    if (results.length === 0)
      return res.status(404).json({ message: "Order tidak ditemukan" });

    res.json(results[0]);
  });
};

// CREATE order baru
export const createorders = (req, res) => {
  const { CUST_ID, USER_ID, TOTAL, METHOD_ID, BANK_TRANS, RECEIPT_NUMBER } = req.body;

  // Validasi sederhana (sesuaikan field mana yang wajib diisi)
  if (!CUST_ID || !TOTAL)
    return res.status(400).json({ message: "CUST_ID dan TOTAL wajib diisi" });

  const sql = `INSERT INTO orders 
    (CUST_ID, USER_ID, TOTAL, METHOD_ID, BANK_TRANS, RECEIPT_NUMBER) 
    VALUES (?, ?, ?, ?, ?, ?)`;

  const values = [CUST_ID, USER_ID, TOTAL, METHOD_ID, BANK_TRANS, RECEIPT_NUMBER];

  db.query(sql, values, (err, result) => {
    if (err) return res.status(500).json(err);

    res.status(201).json({
      message: "Order berhasil ditambahkan",
      ORDER_ID: result.insertId,
      ...req.body
    });
  });
};

// UPDATE order
export const updateorders = (req, res) => {
  const { id } = req.params;
  const { CUST_ID, USER_ID, TOTAL, METHOD_ID, BANK_TRANS, RECEIPT_NUMBER } = req.body;

  const sql = `UPDATE orders SET 
   CUST_ID = ?, USER_ID = ?, TOTAL = ?, 
    METHOD_ID = ?, BANK_TRANS = ?, RECEIPT_NUMBER = ? 
    WHERE ORDER_ID = ?`;

  const values = [CUST_ID, USER_ID, TOTAL, METHOD_ID, BANK_TRANS, RECEIPT_NUMBER, id];

  db.query(sql, values, (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Order tidak ditemukan" });

    res.json({
      message: "Order berhasil diupdate",
      ORDER_ID: id,
      ...req.body
    });
  });
};

// DELETE order
export const deleteorders = (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM orders WHERE ORDER_ID = ?";

  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Order tidak ditemukan" });

    res.json({
      message: "Order berhasil dihapus",
      ORDER_ID: id,
    });
  });
};