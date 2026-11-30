import { Request, Response} from "express";
import { addPost, deletePost, getAllPosts, getPostById, getPostBySlug, updatePost } from "../services/post.service";
import z from "zod";
import { generateSlug } from "../shared/general.util";
import { getCategoryById } from "../services/category.service";
import { getTagsByIds } from "../services/tag.service";
import { addPostTags, getPostTags } from "../services/post-tag.service";

// Create a tag controller to handle the request and response for the tag routes
export const getPostsController = async (req: Request, res: Response) =>{
    // Validate the request body using zod
        const schema = z.object({
            categoryId: z.string().optional(),
            tagId: z.string().optional()
        });
    
        // parsing query string variables
        const safeData = schema.safeParse(req.query);
        if(!safeData.success){
            return res.status(400).json({message: 'Invalid data', errors: safeData.error})
        }

    const { categoryId, tagId } = safeData.data;


    const posts = await getAllPosts({
        categoryId: categoryId ? parseInt(categoryId) : undefined,
        tagId: tagId ? parseInt(tagId) : undefined
    });

    return res.json(posts);
}



export const addPostController = async ( req: Request, res: Response)=>{
    
     // Validate the request body using zod
        const schema = z.object({
            title: z.string(),
            content: z.string(),
            categoryId: z.number(),
            tagIds: z.array(z.number()).optional()
        });
    
        const safeData = schema.safeParse(req.body);
        if(!safeData.success){
            return res.status(400).json({message: 'Invalid data', errors: safeData.error})
        }

    const { title, content, categoryId, tagIds } = safeData.data;

    
    // refactor above code to use a function with name validateTags
    await validateTags(res, tagIds);
    



    let slug = generateSlug(title);

    // check if slug is unique 
    const postAlreadyExysts = await getPostBySlug(slug); 

    if(postAlreadyExysts){
        slug = generateSlug(title, true);
    }


    // verify if category id is valid 
    const category = await getCategoryById(categoryId);
    if(!category){
        return res.status(400).json({message: 'Invalid category id'});
    }

    const newPost = await addPost(
        title, 
        content, 
        categoryId,
         1, // hardcoded user id for now, will be replaced with the logged in user id later
          slug);

    // add tags to post
    if(tagIds && tagIds.length > 0){
        await addPostTags(newPost.id, tagIds);
    }
          

    return res.json(newPost);
}


export const updatePostController = async (req: Request, res: Response)=>{
     
    const userId = 1; // hardcoded user id for now, will be replaced with the logged in user id later

   // Validate the request body using zod
        const schema = z.object({
            id: z.number(),
            title: z.string().optional(),
            content: z.string().optional(),
            categoryId: z.number().optional(),
            tagIds: z.array(z.number()).optional()
        });
    
        const safeData = schema.safeParse(req.body);
        if(!safeData.success){
            return res.status(400).json({message: 'Invalid data', errors: safeData.error})
        }

        let { id,title, content, categoryId, tagIds } = safeData.data;

        // checking if post id is valid
        const post = await getPostById(id);

        // check if all tags are valid
        await validateTags(res, tagIds)

         if(!post){
            return res.status(404).json({message: 'Post not found'});
        }

        // make sure if user has rights to update the post 
          if(post.userId !== userId){
            return res.status(403).json({message: 'You are not authorized to update this post'});
        }
        
        // check if category id is valid 
        if(categoryId){
            const category = await getCategoryById(categoryId);
            if(!category){
                return res.status(400).json({message: 'Invalid category id'});
        }
        }
     
        let slug;
        // check if title was updated, if yes, generate a new slug  
        if(title && title !== post.title){
             slug = generateSlug(title);

            // check if slug is unique
            const existingPostWithGivenSlug = await getPostBySlug(slug);

            if(existingPostWithGivenSlug)
                slug = generateSlug(title, true);
        }
 
        const updatedPost = await updatePost(id, title, content, categoryId, slug);
        
        const postTagRelations = await getPostTags(id);
    
        
        // add tags to post
    if(tagIds && tagIds.length > 0){
        tagIds = tagIds?.filter((tagId)=>{
            const postTag = postTagRelations.find((postTagRelations)=>{
                return postTagRelations.tagId === tagId;
            });
            return !postTag;
        })

        if(tagIds.length>0)
            await addPostTags(post.id, tagIds);
    }

        return res.json(updatedPost);
    }




export const deletePostController = async (req: Request, res: Response)=>{
        
    const userId = 1; // hardcoded user id for now, will be replaced with the logged in user id later

   // Validate the request body using zod
        const schema = z.object({
            id: z.number(),
        });
    
        const safeData = schema.safeParse(req.body);
        if(!safeData.success){
            return res.status(400).json({message: 'Invalid data', errors: safeData.error})
        }

        const { id } = safeData.data;

        // checking if post id is valid
        const post = await getPostById(id);

        if(!post){
            return res.status(404).json({message: 'Invalid Post id'});
                }

        // make sure if user has rights to delete the post 
        if(post.userId !== userId){
            return res.status(403).json({message: 'You are not authorized to delete this post'});
                }
                

        await deletePost(id);

            //return res.json({message: 'Tag deleted successfully'});
            
            return res.json({post});

    }


    export const getPostBySlugController = async (req: Request, res: Response)=>{
        const slug = req.params.slug as string;
         
        if(!slug)
            return res.status(400).json({message: 'Invalid slug'});

        const post = await getPostBySlug(slug);

        if(!post)
             return res.status(404).json({message: 'Post not found'});

        return res.json(post);
    }


    
    async function validateTags(res: Response, tagIds?: number[], ){
        if(tagIds && tagIds.length > 0){
        // check if all tag ids are valid
        const tags = await getTagsByIds(tagIds);
        if(tags.length !== tagIds.length){
            return res.status(400).json({message: 'Invalid tag id(s)'});
        }

    }
    }
    