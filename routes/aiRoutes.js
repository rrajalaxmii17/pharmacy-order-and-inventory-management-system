const express = require("express");
const router = express.Router();
const aiController = require("../controllers/aiController");

/**
 * @swagger
 * tags:
 *   name: AI
 *   description: AI Recommendation APIs
 */

/**
 * @swagger
 * /api/ai/recommend:
 *   post:
 *     summary: Recommend Medicines
 *     tags: [AI]
 *     responses:
 *       200:
 *         description: AI Recommendation
 */
router.post("/recommend", aiController.recommendMedicine);

module.exports = router;