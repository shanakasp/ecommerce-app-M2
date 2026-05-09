import mongoose, { Model } from 'mongoose';
export interface ICategory {
    _id: mongoose.Types.ObjectId;
    name: string;
    slug: string;
    image?: string;
    createdAt: Date;
    updatedAt: Date;
}
declare const Category: Model<ICategory>;
export default Category;
//# sourceMappingURL=Category.d.ts.map