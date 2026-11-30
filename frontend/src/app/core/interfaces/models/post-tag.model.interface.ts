import { Ipost } from "./post.model.interface";
import { Itag } from "./tag.model.interface";




export interface IpostTag{
    postId: number;
    tagId: number;
    post: Ipost;
    tag: Itag;
    createdAt: string;
    updatedAt: string;
}