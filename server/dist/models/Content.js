import mongoose, { Schema } from 'mongoose';
const contentSchema = new Schema({
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    body: { type: String, required: true },
    metaDescription: { type: String },
}, { timestamps: true });
const Content = mongoose.model('Content', contentSchema);
export default Content;
//# sourceMappingURL=Content.js.map