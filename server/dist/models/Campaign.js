import mongoose, { Schema } from 'mongoose';
const campaignSchema = new Schema({
    name: { type: String, required: true },
    type: { type: String, enum: ['banner', 'email'], default: 'banner' },
    content: { type: String, default: '' },
    startDate: { type: Date },
    endDate: { type: Date },
    active: { type: Boolean, default: true },
}, { timestamps: true });
const Campaign = mongoose.model('Campaign', campaignSchema);
export default Campaign;
//# sourceMappingURL=Campaign.js.map