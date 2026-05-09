import mongoose, { Schema, Model, Types } from 'mongoose';

export interface IReturnItem {
  productName: string;
  quantity: number;
  reason: string;
}

export interface IReturn {
  _id: Types.ObjectId;
  orderId: string;
  order: Types.ObjectId;
  items: IReturnItem[];
  status: 'requested' | 'approved' | 'refunded' | 'rejected';
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const returnItemSchema = new Schema<IReturnItem>({
  productName: { type: String, required: true },
  quantity: { type: Number, required: true },
  reason: { type: String, required: true },
});

const returnSchema = new Schema<IReturn>(
  {
    orderId: { type: String, required: true },
    order: { type: Schema.Types.ObjectId, ref: 'Order', required: true },
    items: [returnItemSchema],
    status: { type: String, enum: ['requested', 'approved', 'refunded', 'rejected'], default: 'requested' },
    notes: { type: String },
  },
  { timestamps: true }
);

const Return: Model<IReturn> = mongoose.model<IReturn>('Return', returnSchema);
export default Return;
