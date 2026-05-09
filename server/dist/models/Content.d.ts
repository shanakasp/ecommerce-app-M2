import { Model, Types } from 'mongoose';
export interface IContent {
    _id: Types.ObjectId;
    slug: string;
    title: string;
    body: string;
    metaDescription?: string;
    createdAt: Date;
    updatedAt: Date;
}
declare const Content: Model<IContent>;
export default Content;
//# sourceMappingURL=Content.d.ts.map