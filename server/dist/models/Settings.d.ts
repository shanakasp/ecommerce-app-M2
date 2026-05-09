import mongoose, { Model } from 'mongoose';
export interface ISettings {
    _id: mongoose.Types.ObjectId;
    storeName: string;
    supportEmail: string;
    currency: string;
    notifyOnOrder: boolean;
    notifyOnNewUser: boolean;
    updatedAt: Date;
}
declare const Settings: Model<ISettings>;
export default Settings;
//# sourceMappingURL=Settings.d.ts.map