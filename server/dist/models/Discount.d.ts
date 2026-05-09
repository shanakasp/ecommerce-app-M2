import mongoose, { Model } from 'mongoose';
export interface IDiscount {
    _id: mongoose.Types.ObjectId;
    code: string;
    type: 'percentage' | 'fixed';
    value: number;
    minOrder?: number;
    expiresAt?: Date;
    usageLimit?: number;
    usedCount: number;
    active: boolean;
    createdAt: Date;
    updatedAt: Date;
}
declare const Discount: Model<IDiscount>;
export default Discount;
//# sourceMappingURL=Discount.d.ts.map