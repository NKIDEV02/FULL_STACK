import { Sequelize, where } from "sequelize";
import { comment } from "../models/comment";
import { user } from "../models/user";
import { group } from "node:console";


export const getPostComments = async (postId: number)=>{
     
     return comment.findAll({ 
         include: [
    {
      association: 'user',
      attributes: { exclude: ['password'] } // Exclut uniquement le mot de passe
    }
  ],
        where: {
             postId // where postId = postId
            },
            order: [['createdAt', 'DESC']] // Order by createdAt DESC
        }); 
}
 

export const addComment = (postId: number, content: string, userId: number)=>{
     const Comment = new comment();

     Comment.postId = postId;
     Comment.content = content;
     Comment.userId = userId;

     return Comment.save();

}


export const getCommentById = async(commentId: number)=>{

     return comment.findByPk(commentId);
}


export const updateComment = async(commentId: number, content: string)=>{
     const comment = await getCommentById(commentId);
     if(!comment)
          throw new Error('Comment not found');

     comment.content = content;

     return comment.save();
}



export const deleteComment = async (commentId: number)=>{
     const comment = await getCommentById(commentId);
     if(!comment)
          throw new Error('Comment not found');

     return comment.destroy();
}


export const deletePostComments = async (postId: number | number []) => {
     return comment.destroy({
          where: {
               postId
          }
     });
}


export const getTotalCommentsByPostIds = async (postId: number[]) => {
     return comment.findAll({
          attributes: ['postId', [
               Sequelize.fn('COUNT', Sequelize.col('id')), 'totalComments'
          ]],
          where: {
               postId // postIds in (1,2,3)
          },
          group: ['postId']
     })
}