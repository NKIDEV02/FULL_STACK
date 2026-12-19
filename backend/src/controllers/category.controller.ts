import { Request, Response } from "express";
import { category } from "../models/category";
import { addCategory, deleteCategory, getAllCategories, getCategoryById, getCategoryBySlug, updateCategory } from "../services/category.service";
import { generateSlug } from "../shared/general.util";
import z from "zod";
import { user } from "../models/user";
import { deletePost, getAllPosts } from "../services/post.service";
import { deletePostTagRelations } from "../services/post-tag.service";
import { deletePostComments } from "../services/comment.service";


// Create a category controller to handle the request and response for the category routes
export const getCategories = async (req: Request, res: Response) =>{
     // get user from req
        const User = (req as any).user as user;

    const categories = await getAllCategories({
        userId: User.get('id')
    });

    res.json(categories);
}



// Get a category controller by slug from request and response for the category routes
export const getCategoryBySlugController = async (req: Request, res: Response) =>{

    const slug = req.params.slug as string;

     if(!slug)
            return res.status(400).json({message: 'Invalid slug'});
    
    const category = await getCategoryBySlug(slug);

    if(!category){
        return res.status(404).json({message: 'Category not found'})
    }

    res.json(category);
}



// Add a category controller to handle the request and response for the category routes
export const addCategoryController = async (req: Request, res: Response) =>{
    
    // Validate the request body using zod
    const schema = z.object({
        name: z.string()
    });

    const schemaValidation = schema.safeParse(req.body);
    if(!schemaValidation.success){
        return res.status(400).json({message: 'Invalid data', errors: schemaValidation.error})
    }


    const User = (req as any).user as user;
    
    const {name} = req.body;
    const userId = User.get('id'); 
    let slug = generateSlug(name);

    const categoryBySlug = await getCategoryBySlug(slug);

    if(categoryBySlug){
        slug = generateSlug(name, true)
    }

    const Category = await addCategory(name, slug, userId);

    res.json(Category)
}



// Update a category controller to handle the request and response for the category routes
export const updateCategoryController = async (req: Request, res: Response) =>{


     // Validate the request body using zod
    const schema = z.object({
        name: z.string(),
        id: z.number()
    });

    const schemaValidation = schema.safeParse(req.body);
    if(!schemaValidation.success){
        return res.status(400).json({message: 'Invalid data', errors: schemaValidation.error})
    }
    
    
    let {name, id} = req.body;

    let slug = generateSlug(name);

    const categoryBySlug = await getCategoryBySlug(slug);

    if(categoryBySlug){
        res.status(400).json({message: 'Category already exists'})
    }

    // check if category exist by the given id 
    let dbCategory = await getCategoryById(id);

    if(!dbCategory){
        res.status(404).json({message: 'Category not found'})
    }

    // update the category
    let updatedCategory = await updateCategory(name, slug, id);

    res.json(updatedCategory);

}



// Delete a category controller to handle the request and response for the category routes
export const deleteCategoryController = async (req: Request, res: Response)=>{
    

     // Validate the request body using zod
    const schema = z.object({
        id: z.number()
    });

    const schemaValidation = schema.safeParse(req.body);
    if(!schemaValidation.success){
        return res.status(400).json({message: 'Invalid data', errors: schemaValidation.error})
    }
    
    
    const {id} = req.body;

    const Category = await getCategoryById(id);
    if(!Category){
        res.status(404).json({message: 'Category not found'})
    }


    // getting all posts that belongs to the category and delete them
    const posts = getAllPosts({
        categoryId: id
    })

    const postIds = (await posts).map(post => post.get('id'));

 
    await deletePostTagRelations({
        postId: postIds
    }); // delete post tag relations

    await deletePostComments(postIds); // delete post comments

    await deletePost(postIds); // delete posts

    await deleteCategory(id)


    res.json(Category)
}