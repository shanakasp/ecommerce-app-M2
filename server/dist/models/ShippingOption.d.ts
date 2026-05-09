import mongoose, { Model } from 'mongoose';
export interface IShippingOption {
    _id: mongoose.Types.ObjectId;
    name: string;
    price: number;
    minOrder?: number;
    description?: string;
    estimatedDays?: string;
    active: boolean;
    createdAt: Date;
    updatedAt: Date;
}
declare const ShippingOption: Model<IShippingOption>;
export default ShippingOption;
//# sourceMappingURL=ShippingOption.d.ts.map