import express from "express";
import {
  loginUser,
  registerUser,
  loginUserWithPIN
} from "../controllers/userController.js";

const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);
userRouter.post("/login-pin", loginUserWithPIN); 
export default userRouter;
