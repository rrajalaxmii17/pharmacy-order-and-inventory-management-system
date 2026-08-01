const recommendMedicine = async (req, res) => {

  const { symptoms } = req.body;

  let medicines = [];

  if (symptoms.toLowerCase().includes("fever")) {

    medicines = [
      "Paracetamol",
      "Crocin",
      "Dolo 650"
    ];

  }

  else if (symptoms.toLowerCase().includes("cold")) {

    medicines = [
      "Cetirizine",
      "Sinarest"
    ];

  }

  else {

    medicines = [
      "Consult Doctor"
    ];

  }

  res.json({

    success: true,

    recommended: medicines

  });

};

module.exports = {

  recommendMedicine

};