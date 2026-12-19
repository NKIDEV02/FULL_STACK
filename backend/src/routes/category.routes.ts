import { Router } from "express";
import { addCategoryController, deleteCategoryController, getCategories, getCategoryBySlugController, updateCategoryController } from "../controllers/category.controller";
import { authenticateJWT, authenticateJWTOptional } from "../shared/auth.util";

const router = Router();

router.get('/', authenticateJWTOptional, getCategories); //Admin GET categories (display)
router.post('/', authenticateJWT, addCategoryController); // client POST categories (add)
router.put('/', authenticateJWT, updateCategoryController); // client PUT categories (update)
router.delete('/', authenticateJWT, deleteCategoryController); // DELETE categories (delete)

router.get('/slug/:slug', getCategoryBySlugController); //  GET category by slug



export default router;
