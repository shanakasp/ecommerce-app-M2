import mongoose, { Schema } from 'mongoose';
const productSchema = new Schema({
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    compareAtPrice: { type: Number },
    image: { type: String, default: '' },
    images: [{ type: String }],
    category: { type: Schema.Types.ObjectId, ref: 'Category' },
    brand: { type: Schema.Types.ObjectId, ref: 'Brand' },
    inStock: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
}, { timestamps: true });
const Product = mongoose.model('Product', productSchema);
export default Product;
//# sourceMappingURL=Product.js.map