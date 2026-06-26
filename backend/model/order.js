const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true},
    products: [
        {
            product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', requires: true},
            quantity: { type: Number, required: true, min: 1}
        }
    ],
    totalAmount: { type: Number, required: true},
    address: {
        fullName: { type: String, required: true},
        street: { type: String, required: true},
        city: { type: String, required: true}, 
        country: { type: String, required: true}
    },

}, { timestamps: true});

module.exports = mongoose.model('Order', orderSchema);