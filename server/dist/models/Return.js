import mongoose, { Schema } from 'mongoose';
const returnItemSchema = new Schema({
    productName: { type: String, required: true },
    quantity: { type: Number, required: true },
    reason: { type: String, required: true },
});
const returnSchema = new Schema({
    orderId: { type: String, required: true },
    order: { type: Schema.Types.ObjectId, ref: 'Order', required: true },
    items: [returnItemSchema],
    status: { type: String, enum: ['requested', 'approved', 'refunded', 'rejected'], default: 'requested' },
    notes: { type: String },
}, { timestamps: true });
const Return = mongoose.model('Return', returnSchema);
export default Return;
//# sourceMappingURL=Return.js.map