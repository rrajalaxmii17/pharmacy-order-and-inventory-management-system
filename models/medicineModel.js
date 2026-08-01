const db = require("../config/db");

// Add Medicine
const addMedicine = async ({ name, category, stock, price }) => {
  const result = await db.query(
    `INSERT INTO medicines(name, category, stock, price)
     VALUES($1,$2,$3,$4)
     RETURNING *`,
    [name, category, stock, price]
  );

  return result.rows[0];
};

// Get Medicines
const getMedicines = async () => {
  const result = await db.query(
    "SELECT * FROM medicines ORDER BY id ASC"
  );

  return result.rows;
};

// Get Medicine By ID
const getMedicineById = async (id) => {
  const result = await db.query(
    "SELECT * FROM medicines WHERE id=$1",
    [id]
  );

  return result.rows[0];
};

// Update Stock
const updateStock = async (id, quantity) => {
  const result = await db.query(
    `UPDATE medicines
     SET stock = stock + $1
     WHERE id=$2
     RETURNING *`,
    [quantity, id]
  );

  return result.rows[0];
};

// Low Stock Medicines
const getLowStock = async () => {
  const result = await db.query(
    "SELECT * FROM medicines WHERE stock<threshold"
  );

  return result.rows;
};

module.exports = {
  addMedicine,
  getMedicines,
  getMedicineById,
  updateStock,
  getLowStock,
};