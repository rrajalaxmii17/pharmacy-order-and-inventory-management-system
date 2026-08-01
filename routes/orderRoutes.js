const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");

/**
 * @swagger
 * tags:
 *   name: Orders
 *   description: Order APIs
 */

/**
 * @swagger
 * /api/orders:
 *   post:
 *     summary: Place Order
 *     tags: [Orders]
 *     responses:
 *       201:
 *         description: Order Created
 */
router.post("/", orderController.placeOrder);

/**
 * @swagger
 * /api/orders/{id}:
 *   get:
 *     summary: Get Order Details
 *     tags: [Orders]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Order Details
 */
router.get("/:id", orderController.getOrder);

module.exports = router;