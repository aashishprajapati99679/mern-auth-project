import express from "express";
import { userAll, userCreate, userDelete, userLogin, userSingle, userUpdate } from "../controllers/userController.js";
import authUser from "../middleware/authUser.js";
const userRouter = express.Router();

userRouter.post('/create', userCreate);
userRouter.post('/login', userLogin);
userRouter.get('/all' ,authUser , userAll);
userRouter.get('/user/:id' ,authUser , userSingle);
userRouter.put('/update/:id' ,authUser , userUpdate);
userRouter.delete('/delete/:id' ,authUser , userDelete);

export default userRouter;
