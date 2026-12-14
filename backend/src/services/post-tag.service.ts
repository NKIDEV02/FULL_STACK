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



export const deletePostTagRelations = async ({postId, tagId}:{
    postId?: number | number[],
    tagId?: number | number[],

})=>{

    let where: any = {};
    if(postId) where.postId = postId;
    if(tagId) where.tagId = tagId;


     // Sécurité : ne rien supprimer si aucun filtre n'est fourni
    //if (Object.keys(where).length === 0) return 0;


    return await postTag.destroy({
        where
    })
}
