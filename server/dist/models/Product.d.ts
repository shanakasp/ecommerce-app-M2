import { Model, Types } from 'mongoose';
export interface IProduct {
    _id: Types.ObjectId;
    name: string;
    slug: string;
    description: string;
    price: number;
    compareAtPrice?: number;
    image?: string;
    images?: string[];
    category?: Types.ObjectId;
    brand?: Types.ObjectId;
    inStock: boolean;
    featured: boolean;
    createdAt: Date;
    updatedAt: Date;
}
declare const Product: Model<IProduct>;
export default Product;
//# sourceMappingURL=Product.d.ts.map