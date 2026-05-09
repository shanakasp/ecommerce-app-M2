import mongoose, { Schema, Model } from 'mongoose';

export interface ICampaign {
  _id: mongoose.Types.ObjectId;
  name: string;
  type: 'banner' | 'email';
  content: string;
  startDate?: Date;
  endDate?: Date;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const campaignSchema = new Schema<ICampaign>(
  {
    name: { type: String, required: true },
    type: { type: String, enum: ['banner', 'email'], default: 'banner' },
    content: { type: String, default: '' },
    startDate: { type: Date },
    endDate: { type: Date },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Campaign: Model<ICampaign> = mongoose.model<ICampaign>('Campaign', campaignSchema);
export default Campaign;
