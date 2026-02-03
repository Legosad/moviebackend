import express from "express";
import { getUser, getMe, updateMe, addFavorites, removeFavorites } from "../controllers/userController.js";
import { protect } from './../middleware/authMiddleware.js';

const router = express.Router();

router.get("/", protect, getMe);
router.get("/:id", protect, getUser);
router.put("/", protect, updateMe);

//favorites
router.post("/favorites", protect, addFavorites);
router.delete("/favorites/:movieId", protect, removeFavorites);

export default router