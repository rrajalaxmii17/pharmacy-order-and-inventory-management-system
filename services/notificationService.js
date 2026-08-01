const notifyLowStock = (io, medicine) => {

    io.emit("lowStock", {

        message: "Low Stock Alert",

        medicine

    });

};

module.exports = {
    notifyLowStock
};