import mongoose, { Schema, Model } from 'mongoose';

export interface ICategory {
  _id: mongoose.Types.ObjectId;
  name: string;
  slug: string;
  image?: string;
  createdAt: Date;
  updatedAt: Date;
}

const categorySchema = new Schema<ICategory>(
  {
    name: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
    image: { type: String, default: '' },
  },
  { timestamps: true }
);

const Category: Model<ICategory> = mongoose.model<ICategory>('Category', categorySchema);
export default Category;
