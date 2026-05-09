import mongoose, { Schema, Model, Types } from 'mongoose';

export interface IContent {
  _id: Types.ObjectId;
  slug: string;
  title: string;
  body: string;
  metaDescription?: string;
  createdAt: Date;
  updatedAt: Date;
}

const contentSchema = new Schema<IContent>(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    body: { type: String, required: true },
    metaDescription: { type: String },
  },
  { timestamps: true }
);

const Content: Model<IContent> = mongoose.model<IContent>('Content', contentSchema);
export default Content;
