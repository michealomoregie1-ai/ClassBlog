import mongoose from "mongoose";

const borrowRecordSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Book',
        required: true,
    },
    book_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'book',
        required: true
    },
    borrwed_at: {
        type: Date,
        required: true,
        default: Date.now
    },
    due_at: {
        type:Date,
        required: true
    },
    returned_at: {
        type:Date
    },
})

export default
mongoose.model('borrowRecord', borrowRecordSchema);