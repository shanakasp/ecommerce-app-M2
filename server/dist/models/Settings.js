import mongoose, { Schema } from 'mongoose';
const settingsSchema = new Schema({
    storeName: { type: String, default: 'My Store' },
    supportEmail: { type: String, default: '' },
    currency: { type: String, default: 'USD' },
    notifyOnOrder: { type: Boolean, default: true },
    notifyOnNewUser: { type: Boolean, default: false },
}, { timestamps: { createdAt: false, updatedAt: true } });
const Settings = mongoose.model('Settings', settingsSchema);
export default Settings;
//# sourceMappingURL=Settings.js.map