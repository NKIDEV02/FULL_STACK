import { postTag } from "../models/postTag";
import { tag } from "../models/tag";


export const addPostTags = async (postId: number, tagIds: number[])=>{
   const data: any = tagIds.map((tagId) => ({
            postId,
            tagId
    }))
   
    return await postTag.bulkCreate(data);
}



export const getPostTags = async (postId: number)=>{

    return await postTag.findAll({
        include: [tag],
        where:{
            postId
        }
    })
}