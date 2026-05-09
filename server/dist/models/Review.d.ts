import { Model, Types } from 'mongoose';
export interface IReview {
    _id: Types.ObjectId;
    product: Types.ObjectId;
    user: Types.ObjectId;
    name: string;
    rating: number;
    comment: string;
    createdAt: Date;
    updatedAt: Date;
}
declare const Review: Model<IReview>;
export default Review;
//# sourceMappingURL=Review.d.ts.map