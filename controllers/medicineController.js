const medicineModel = require("../models/medicineModel");

// Add Medicine
const addMedicine = async (req, res) => {
  try {
    const medicine = await medicineModel.addMedicine(req.body);

    res.status(201).json({
      success: true,
      message: "Medicine Added Successfully",
      data: medicine
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

// Get Medicines
const getMedicines = async (req, res) => {

  try {

    const medicines = await medicineModel.getMedicines();

    res.json({
      success: true,
      data: medicines
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

// Update Stock
const updateStock = async (req, res) => {

  try {

    const id = req.params.id;
    const { quantity } = req.body;

    const medicine = await medicineModel.updateStock(id, quantity);

    if (medicine.stock < medicine.threshold) {

      const io = req.app.get("io");

      io.emit("lowStock", {
        medicine: medicine.name,
        stock: medicine.stock
      });

    }

    res.json({
      success: true,
      data: medicine
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

// Low Stock
const lowStock = async (req, res) => {

  const medicines = await medicineModel.getLowStock();

  res.json({
    success: true,
    data: medicines
  });

};

module.exports = {

  addMedicine,
  getMedicines,
  updateStock,
  lowStock

};