const orderModel = require("../models/orderModel");
const medicineModel = require("../models/medicineModel");

const placeOrder = async (req, res) => {

  try {

    const { user_id, medicine_list } = req.body;

    let total = 0;

    for (const item of medicine_list) {

      const medicine = await medicineModel.getMedicineById(item.medicine_id);

      if (!medicine) {

        return res.status(404).json({
          message: "Medicine Not Found"
        });

      }

      if (medicine.stock < item.quantity) {

        return res.status(400).json({
          message: "Insufficient Stock"
        });

      }

      total += medicine.price * item.quantity;

    }

    const order = await orderModel.createOrder(user_id, total);

    for (const item of medicine_list) {

      await orderModel.addOrderItem(
        order.id,
        item.medicine_id,
        item.quantity
      );

      await medicineModel.updateStock(
        item.medicine_id,
        -item.quantity
      );

    }

    res.status(201).json({
      success: true,
      order
    });

  }

  catch (err) {

    res.status(500).json({
      success: false,
      message: err.message
    });

  }

};

const getOrder = async (req, res) => {

  try {

    const order = await orderModel.getOrder(req.params.id);

    res.json(order);

  }

  catch (err) {

    res.status(500).json({
      message: err.message
    });

  }

};

module.exports = {

  placeOrder,
  getOrder

};