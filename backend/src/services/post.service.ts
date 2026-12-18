
import { category } from "../models/category";
import { post } from "../models/post";


export const getAllPosts = (filters: {
      categoryId?: number | undefined;
     tagId?: number | undefined;
     userId?: number | undefined;
})=>{
     let where: any = {};

     if(filters.categoryId)
          where.categoryId = filters.categoryId;

     if(filters.userId)
          where.userId = filters.userId;





     return post.findAll({
          where,
          include: [
     'category',
     {
     association: 'tags',
     ...(filters.tagId ? { where: { id: filters.tagId } } : {})
     }
,
     {
          association: 'user',
          attributes: { exclude: ['password'] } // Exclut uniquement le mot de passe
     }
     ],
     order:[
          ['createdAt', 'DESC']
     ]
     });


}


export const getPostBySlug = (slug: string)=>{
     return post.findOne({
          include: [category],
          where:{
               slug
          }
     }
     )
}


export const addPost = (title: string, content: string, categoryId: number, userId: number, slug: string)=>{
     const Post = new post();
     Post.title = title;
     Post.content = content;
     Post.categoryId = categoryId;
     Post.userId = userId;
     Post.slug = slug;

     return Post.save();

}

export const getPostById = (id: number)=>{
     return post.findByPk(id);
}

export const updatePost = async(id: number, title?: string, content?: string, 
     categoryId?: number, slug?: string)=>{
     const post = await getPostById(id);
     if(!post)
          throw new Error('Post not found');
     
     if(title)
           post.title = title;

     if(content)
          post.content = content;

     if(categoryId)
          post.categoryId = categoryId;

     if(slug)
          post.slug = slug;


     return post.save();
}


export const deletePost = (id: number | number [])=>{
     return post.destroy({
          where:{
               id
          }
     })
}