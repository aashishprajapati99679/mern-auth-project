import express from "express";
import authUser from '../middleware/authUser.js';
import { getProducts, productCreate } from "../controllers/procudtController.js";

const router =
    express.Router();

router.post(
    "/create",
    authUser,
    productCreate
);

router.get(
    "/all",
    authUser,
    getProducts
);

export default router;