import db from '../config/db.js';

//GET
export const getCategories = (req, res) => {
  db.query("SELECT * FROM product_categories", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

//post
export const createCategory = (req, res) => {
  const { CATEGORY_NAME } = req.body;


  db.query(
    "INSERT INTO product_categories (CATEGORY_NAME) VALUES (?)",
    [CATEGORY_NAME],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Kategori berhasil ditambahkan" });
    }
  );
};
//PUT
export const updateCategory = (req, res) => {
  const { id } = req.params;
  const { CATEGORY_NAME } = req.body; 
  db.query(    
    "UPDATE product_categories SET CATEGORY_NAME = ? WHERE CATEGORY_ID = ?",
    [CATEGORY_NAME, id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Kategori berhasil diupdate" });
    }
  );
};