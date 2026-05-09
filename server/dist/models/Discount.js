import mongoose, { Schema } from 'mongoose';
const discountSchema = new Schema({
    code: { type: String, required: true, unique: true, uppercase: true },
    type: { type: String, enum: ['percentage', 'fixed'], required: true },
    value: { type: Number, required: true },
    minOrder: { type: Number },
    expiresAt: { type: Date },
    usageLimit: { type: Number },
    usedCount: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
}, { timestamps: true });
const Discount = mongoose.model('Discount', discountSchema);
export default Discount;
//# sourceMappingURL=Discount.js.map