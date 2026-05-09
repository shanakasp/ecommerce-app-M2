import mongoose, { Schema, Model } from 'mongoose';

export interface ISettings {
  _id: mongoose.Types.ObjectId;
  storeName: string;
  supportEmail: string;
  currency: string;
  notifyOnOrder: boolean;
  notifyOnNewUser: boolean;
  updatedAt: Date;
}

const settingsSchema = new Schema<ISettings>(
  {
    storeName: { type: String, default: 'My Store' },
    supportEmail: { type: String, default: '' },
    currency: { type: String, default: 'USD' },
    notifyOnOrder: { type: Boolean, default: true },
    notifyOnNewUser: { type: Boolean, default: false },
  },
  { timestamps: { createdAt: false, updatedAt: true } }
);

const Settings: Model<ISettings> = mongoose.model<ISettings>('Settings', settingsSchema);
export default Settings;
