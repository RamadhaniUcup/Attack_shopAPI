import db from '../config/db.js';

// GET semua customers
export const getCustomers = (req, res) => {
  db.query("SELECT * FROM customers", (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(result);
  });
};

// POST 
export const createCustomer = (req, res) => {
  const {
    CUST_NAME,
    ADDRESS,
    PLACE_OF_BIRTH,
    DATE_OF_BIRTH,
    CONTACT_NUMBER,
    EMAIL,
    GENDER_ID
  } = req.body;

  
  if (
    !CUST_NAME ||
    !ADDRESS ||
    !PLACE_OF_BIRTH ||
    !DATE_OF_BIRTH ||
    !CONTACT_NUMBER ||
    !EMAIL ||
    !GENDER_ID
  ) {
    return res.status(400).json({
      message: "Semua field wajib diisi"
    });
  }

  const sql = `
    INSERT INTO customers
    (CUST_NAME, ADDRESS, PLACE_OF_BIRTH, DATE_OF_BIRTH, CONTACT_NUMBER, EMAIL, GENDER_ID, CREATED_AT)
    VALUES (?, ?, ?, ?, ?, ?, ?, NOW())
  `;

  db.query(
    sql,
    [
      CUST_NAME,
      ADDRESS,
      PLACE_OF_BIRTH,
      DATE_OF_BIRTH,
      CONTACT_NUMBER,
      EMAIL,
      GENDER_ID
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json({
        message: "Customer berhasil ditambahkan",
        CUST_ID: result.insertId
      });
    }
  );
};
// UPDATE customer
export const updateCustomer = (req, res) => {
  const { id } = req.params;

  const {
    CUST_NAME,
    ADDRESS,
    PLACE_OF_BIRTH,
    DATE_OF_BIRTH,
    CONTACT_NUMBER,
    EMAIL,
    GENDER_ID
  } = req.body;

  const sql = `
    UPDATE customers SET
      CUST_NAME = ?,
      ADDRESS = ?,
      PLACE_OF_BIRTH = ?,
      DATE_OF_BIRTH = ?,
      CONTACT_NUMBER = ?,
      EMAIL = ?,
      GENDER_ID = ?,
      UPDATED_AT = NOW()
    WHERE CUST_ID = ?
  `;

  db.query(
    sql,
    [
      CUST_NAME,
      ADDRESS,
      PLACE_OF_BIRTH,
      DATE_OF_BIRTH,
      CONTACT_NUMBER,
      EMAIL,
      GENDER_ID,
      id
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Customer tidak ditemukan"
        });
      }

      res.json({
        message: "Customer berhasil diupdate"
      });
    }
  );
};
// DELETE customer
export const deleteCustomer = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM customers WHERE CUST_ID = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Customer tidak ditemukan"
      });
    }

    res.json({
      message: "Customer berhasil dihapus"
    });
  });
};
