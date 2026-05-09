import mongoose, { Schema, Model } from 'mongoose';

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

const shippingOptionSchema = new Schema<IShippingOption>(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true, default: 0 },
    minOrder: { type: Number },
    description: { type: String, default: '' },
    estimatedDays: { type: String, default: '' },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const ShippingOption: Model<IShippingOption> = mongoose.model<IShippingOption>('ShippingOption', shippingOptionSchema);
export default ShippingOption;
