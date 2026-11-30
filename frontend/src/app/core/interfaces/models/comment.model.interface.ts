import { Iuser } from "./user.model.interface";


export interface Icomment{
    id: number;
    content: string;
    userId: number;
    user: Iuser;
    postId: number;
    createdAt: string;
    updatedAt: string;
}