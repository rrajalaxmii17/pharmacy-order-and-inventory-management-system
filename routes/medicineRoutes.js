const express = require("express");
const router = express.Router();
const medicineController = require("../controllers/medicineController");

/**
 * @swagger
 * tags:
 *   name: Medicines
 *   description: Medicine Management APIs
 */

/**
 * @swagger
 * /api/medicines:
 *   post:
 *     summary: Add a new medicine
 *     tags: [Medicines]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               category:
 *                 type: string
 *               stock:
 *                 type: integer
 *               price:
 *                 type: number
 *     responses:
 *       201:
 *         description: Medicine Added
 */
router.post("/", medicineController.addMedicine);

/**
 * @swagger
 * /api/medicines:
 *   get:
 *     summary: Get all medicines
 *     tags: [Medicines]
 *     responses:
 *       200:
 *         description: List of medicines
 */
router.get("/", medicineController.getMedicines);

/**
 * @swagger
 * /api/medicines/{id}/stock:
 *   put:
 *     summary: Update medicine stock
 *     tags: [Medicines]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               quantity:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Stock Updated
 */
router.put("/:id/stock", medicineController.updateStock);

/**
 * @swagger
 * /api/medicines/low-stock:
 *   get:
 *     summary: Get low stock medicines
 *     tags: [Medicines]
 *     responses:
 *       200:
 *         description: Low Stock List
 */
router.get("/low-stock", medicineController.lowStock);

module.exports = router;