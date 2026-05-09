import mongoose, { Schema } from 'mongoose';
const brandSchema = new Schema({
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, default: '' },
}, { timestamps: true });
const Brand = mongoose.model('Brand', brandSchema);
export default Brand;
//# sourceMappingURL=Brand.js.map