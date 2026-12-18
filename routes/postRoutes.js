import { Router } from "express";
import { createPost } from "../controller/postController.js";
import upload from "../middleware/multer.js";
import { tokenjwt } from "../middleware/mymiddle.js";

const postRouter = Router()

postRouter.post("/create", tokenjwt, upload.single("image"), createPost);

export default postRouter
