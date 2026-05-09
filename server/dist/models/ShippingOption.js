import mongoose, { Schema } from 'mongoose';
const shippingOptionSchema = new Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true, default: 0 },
    minOrder: { type: Number },
    description: { type: String, default: '' },
    estimatedDays: { type: String, default: '' },
    active: { type: Boolean, default: true },
}, { timestamps: true });
const ShippingOption = mongoose.model('ShippingOption', shippingOptionSchema);
export default ShippingOption;
//# sourceMappingURL=ShippingOption.js.map