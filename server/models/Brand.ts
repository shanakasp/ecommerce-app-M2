import mongoose, { Schema, Model } from 'mongoose';

export interface IBrand {
  _id: mongoose.Types.ObjectId;
  name: string;
  slug: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

const brandSchema = new Schema<IBrand>(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, default: '' },
  },
  { timestamps: true }
);

const Brand: Model<IBrand> = mongoose.model<IBrand>('Brand', brandSchema);
export default Brand;
