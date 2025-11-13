import e from "express";
import authorization from "../middlewares/authorization.js"
import BorrowRecord from "../models/BorrowRecord.js";
import { addBook, getBooks, getOneBook, putOneBook, delBook, postBook, postOneBook } from "../controllers/bookController.js";


const bookRouter = e.Router()

bookRouter.get('/', getBooks)

bookRouter.get('/:id', getOneBook)

bookRouter.post('/',authorization('admin', 'librarian'), addBook)

bookRouter.put('/:id',authorization('admin','librarian'), putOneBook)

bookRouter.delete('/:id',authorization('admin'), delBook)




bookRouter.post('/:id/borrow',authorization('Member'), async (req, res) => {
    const book = await
    Book.findById(req.params.id);
    if (!book || book.status === 'Borrowed')
    return
        res.status(400).json({message : 'Book unavailable'});

        const record = await
        BorrowRecord.create({
            user_id: req.user_id,
            book_id: book_id,
            due_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        })

        book.status = 'Borrowed';
        await book.save();

        res.json({message: 'Book borrowed successfully', record});

}, postBook)

bookRouter.post('/:Id/return',authorization(['Member']), async (req, res) => {
    const record = await
    BorrowRecord.findOne({
        user_id: req.user_id,
        book_id: req.params.Id,
        returned_at: null,
    });

    if (!record) return
    res.status(400).json({message: 'No active borrow found'});

    record.returned_at = new Date();
    await record.save();

    const book = await
    Book.findById(req.params.Id);
    book.status = 'Available';
    await book.save();

    res.json({message: 'Book returned successfully'});
}, postOneBook)

export default bookRouter