const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
    {
        Name: {
            type: String,
            required: true,
            trim: true
        },
        Price: {
            type: Number,
            required: true
        },
    },
    {
        timestamps: true,
    }
);
module.exports = mongoose.model("Product", productSchema);