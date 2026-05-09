import { Model, Types } from 'mongoose';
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
declare const Return: Model<IReturn>;
export default Return;
//# sourceMappingURL=Return.d.ts.map