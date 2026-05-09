import { Model, Types } from 'mongoose';
export interface IOrderItem {
    product: Types.ObjectId;
    name: string;
    price: number;
    quantity: number;
    image?: string;
}
export interface IShippingAddress {
    fullName: string;
    email: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
}
export type OrderStatus = 'pending' | 'paid' | 'shipped' | 'delivered';
export interface IOrder {
    _id: Types.ObjectId;
    orderId: string;
    user?: Types.ObjectId;
    items: IOrderItem[];
    subtotal: number;
    shipping: number;
    tax: number;
    total: number;
    shippingAddress: IShippingAddress;
    status: OrderStatus;
    createdAt: Date;
    updatedAt: Date;
}
declare const Order: Model<IOrder>;
export default Order;
//# sourceMappingURL=Order.d.ts.map