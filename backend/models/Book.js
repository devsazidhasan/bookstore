const mongoose = require("mongoose");

const bookSchema = mongoose.Schema(
    {
        title: { type: String, required: true },
        author: String,
        description: String,
        price: { type: Number, required: true, default: 0 },
        countInStock: { type: Number, required: true, default: 0 },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Book", bookSchema);
