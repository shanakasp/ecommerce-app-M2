import { Model, Types } from 'mongoose';
export interface IAddress {
    _id?: Types.ObjectId;
    label?: string;
    fullName: string;
    phone?: string;
    address: string;
    city: string;
    state?: string;
    postalCode: string;
    country: string;
    isDefault?: boolean;
}
export interface IUser {
    _id: Types.ObjectId;
    name: string;
    email: string;
    password: string;
    avatar?: string;
    addresses: IAddress[];
    wishlist: Types.ObjectId[];
    role: 'customer' | 'admin';
    createdAt: Date;
    updatedAt: Date;
}
export interface IUserMethods {
    matchPassword(plain: string): Promise<boolean>;
}
export type UserModel = Model<IUser, object, IUserMethods>;
declare const User: any;
export default User;
//# sourceMappingURL=User.d.ts.map