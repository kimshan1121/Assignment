import express from "express";
import {
  getAllusers,
  getUserById
 
} from "../controllers/userControllers.js";

const router = express.Router();

router.get("/users", getAllusers);
router.get("/users/:id", getUserById);

export default router;
