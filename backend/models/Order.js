const mongoose = require("mongoose");

const orderSchema = mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        orderItems: [
            {
                book: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
                qty: { type: Number, required: true },
                price: { type: Number, required: true },
            },
        ],
        totalPrice: { type: Number, required: true },
        isPaid: { type: Boolean, default: false },
        paidAt: Date,
    },
    { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
