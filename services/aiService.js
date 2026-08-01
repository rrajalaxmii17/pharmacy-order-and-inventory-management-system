const recommend = (symptoms) => {

    symptoms = symptoms.toLowerCase();

    if (symptoms.includes("fever"))
        return ["Paracetamol", "Crocin", "Dolo 650"];

    if (symptoms.includes("cold"))
        return ["Cetirizine", "Sinarest"];

    if (symptoms.includes("pain"))
        return ["Ibuprofen", "Combiflam"];

    return ["Consult Doctor"];
};

module.exports = {
    recommend
};