const db = require("../config/db");

// Create Order
const createOrder = async (userId, totalAmount) => {

  const result = await db.query(
    `INSERT INTO orders(user_id,total_amount,status)
     VALUES($1,$2,$3)
     RETURNING *`,
    [userId, totalAmount, "Completed"]
  );

  return result.rows[0];
};

// Add Order Item
const addOrderItem = async (
  orderId,
  medicineId,
  quantity
) => {

  await db.query(
    `INSERT INTO order_items(order_id,medicine_id,quantity)
     VALUES($1,$2,$3)`,
    [orderId, medicineId, quantity]
  );

};

// Get Order
const getOrder = async (id) => {

  const order = await db.query(
    "SELECT * FROM orders WHERE id=$1",
    [id]
  );

  const items = await db.query(
    `SELECT
        order_items.quantity,
        medicines.name,
        medicines.price
      FROM order_items
      JOIN medicines
      ON medicines.id=order_items.medicine_id
      WHERE order_items.order_id=$1`,
    [id]
  );

  return {
    order: order.rows[0],
    medicines: items.rows,
  };

};

module.exports = {
  createOrder,
  addOrderItem,
  getOrder,
};