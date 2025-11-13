import e, { Router } from "express";
import authorization from "../middlewares/authorization.js";
import { delUser, getUser, postUser, putOneUser, register, signIn } from "../controllers/userController.js";


const userRouter = e.Router()
userRouter.post('/signup', register);

userRouter.get('/', authorization('User'), getUser);

userRouter.post('/', authorization('User'), postUser)

userRouter.put('/:id', authorization('Admin'), putOneUser)

userRouter.delete('/:id', authorization('Admin'), delUser)

userRouter.post('/login', signIn);




export default userRouter