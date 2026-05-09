import mongoose, { Model } from 'mongoose';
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
declare const Campaign: Model<ICampaign>;
export default Campaign;
//# sourceMappingURL=Campaign.d.ts.map