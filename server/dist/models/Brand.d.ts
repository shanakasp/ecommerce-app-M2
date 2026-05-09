import mongoose, { Model } from 'mongoose';
export interface IBrand {
    _id: mongoose.Types.ObjectId;
    name: string;
    slug: string;
    description?: string;
    createdAt: Date;
    updatedAt: Date;
}
declare const Brand: Model<IBrand>;
export default Brand;
//# sourceMappingURL=Brand.d.ts.map