import { Router } from "express";
import { addTagController, deleteTagController, getPostTagsController, getTagBySlugController, getTagsController, updateTagController } from "../controllers/tag.controller";
import { authenticateJWT } from "../shared/auth.util";

const router = Router();

router.get('/', getTagsController); //Admin GET tags (display)
router.post('/', authenticateJWT, addTagController);
router.put('/', authenticateJWT, updateTagController);
router.delete('/', authenticateJWT, deleteTagController);

// Relation between Post and Tag
router.get('/getPostTagRelations/:postId', getPostTagsController);
router.get('/getTagBySlug/:slug', getTagBySlugController); // GET tag by slug





export default router;
 