import { Router } from "express";
import { addPostController, deletePostController, getPostBySlugController, getPostsController, updatePostController } from "../controllers/post.controller";
import { authenticateJWT, authenticateJWTOptional } from "../shared/auth.util";


const router = Router();

router.get('/', authenticateJWTOptional, getPostsController); //Admin GET tags (display)
router.get('/slug/:slug', getPostBySlugController);
router.post('/', authenticateJWT, addPostController);
router.put('/', authenticateJWT, updatePostController);
router.delete('/', authenticateJWT, deletePostController);



export default router;