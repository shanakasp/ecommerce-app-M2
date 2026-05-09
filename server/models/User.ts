import mongoose, { Schema, Model, Types } from 'mongoose';
import bcrypt from 'bcryptjs';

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

const addressSchema = new Schema<IAddress>({
  label: { type: String, default: 'Home' },
  fullName: { type: String, required: true },
  phone: { type: String },
  address: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String },
  postalCode: { type: String, required: true },
  country: { type: String, required: true },
  isDefault: { type: Boolean, default: false },
});

const userSchema = new Schema<IUser, UserModel>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6, select: false },
    avatar: { type: String },
    addresses: [addressSchema],
    wishlist: [{ type: Schema.Types.ObjectId, ref: 'Product' }],
    role: { type: String, enum: ['customer', 'admin'], default: 'customer' },
  },
  { timestamps: true }
);

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.matchPassword = function (plain: string): Promise<boolean> {
  return bcrypt.compare(plain, this.password);
};

const User = mongoose.model<IUser, UserModel>('User', userSchema);
export default User;
