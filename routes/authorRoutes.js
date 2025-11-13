import e from "express";
import authorization from "../middlewares/authorization.js"
import { addAuthor, getAuthors, getOneAuthor, putOneAuthor, delAuthor } from "../controllers/authorController.js";

const authorRouter = e.Router()

authorRouter.get('/', getAuthors)

authorRouter.get('/:id', getOneAuthor)

authorRouter.post('/', authorization(["admin","librarian"]) , addAuthor)

authorRouter.put('/:id',authorization('admin','librarian'), putOneAuthor)

authorRouter.delete('/:id',authorization('admin'), delAuthor)

export default authorRouter