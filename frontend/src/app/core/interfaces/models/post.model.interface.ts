import { Icategory } from "./category.model.interface";
import { Iuser } from "./user.model.interface";


export interface Ipost{
    id: number;
    title: string;
    content: string;
    slug: string;
    userId: string;
    user: Iuser;
    categoryId: number;
    totalComments?: number;
    category: Icategory;
    createdAt: string;
    updatedAt: string;
}